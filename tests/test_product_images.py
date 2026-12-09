from contextlib import ExitStack
import io
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi import HTTPException, UploadFile
from PIL import Image
from sqlalchemy import create_engine, event
from sqlalchemy.orm import Session

with patch.dict(os.environ, {"DATABASE_URL": "sqlite://"}):
    from backend import app as store


def photo():
    raw = io.BytesIO()
    with Image.new("RGB", (8, 8)) as image:
        image.save(raw, "PNG")
    raw.seek(0)
    return UploadFile(file=raw, filename="shirt.png")


class ProductImageTests(unittest.TestCase):
    def setUp(self):
        engine = create_engine("sqlite://")
        store.Base.metadata.create_all(engine)
        self.addCleanup(engine.dispose)
        self.session = Session(engine)
        self.addCleanup(self.session.close)
        resources = ExitStack()
        self.addCleanup(resources.close)
        self.media = Path(resources.enter_context(tempfile.TemporaryDirectory()))
        resources.enter_context(patch.object(store, "UPLOADS", self.media))
        self.product = store.Product(name="Shirt")
        self.session.add(self.product)
        self.session.commit()

    def test_later_invalid_file_keeps_preexisting_photos(self):
        saved = store.add_images(self.product.id, [photo()], self.session)["images"]
        before = set(self.media.iterdir())
        with self.assertRaises(HTTPException) as error:
            store.add_images(self.product.id, [photo(), UploadFile(file=io.BytesIO(b"invalid"))], self.session)
        self.assertEqual(error.exception.status_code, 415)
        self.session.rollback()
        self.assertEqual(set(self.media.iterdir()), before)
        self.assertEqual(store.products(self.session)[0]["images"], saved)

    def test_failed_commit_removes_generated_files(self):
        with patch.object(self.session, "commit", side_effect=RuntimeError("write failed")):
            with self.assertRaises(RuntimeError):
                store.add_images(self.product.id, [photo(), photo()], self.session)
        self.session.rollback()
        self.assertEqual(list(self.media.iterdir()), [])
        self.assertEqual(store.products(self.session)[0]["images"], [])

    def test_listing_batches_related_images(self):
        saved = store.add_images(self.product.id, [photo()], self.session)["images"]
        self.session.add_all(store.Product(name=str(i)) for i in range(14))
        self.session.commit()
        self.session.expunge_all()
        queries = []
        event.listen(self.session.get_bind(), "before_cursor_execute",
                     lambda conn, cursor, sql, params, context, many: queries.append(sql))
        listed = store.products(self.session)
        self.assertEqual(len(listed), 15)
        self.assertEqual(listed[-1]["images"], saved)
        self.assertEqual(len(queries), 2)
