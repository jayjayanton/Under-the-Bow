// Shared catalogue for the homepage and department pages.
// Product facts and prices are carried over from the existing storefront.
// A null price means the shop must confirm it. Stock is tracked per garment/style.
(function () {
  'use strict';

  const clothingFolder = 'assets/products/clothes/';
  const collageVersion = '20261203-es-collages-1';
  const authenticBrandingVersion = '20261203-authentic-branding-1';
  const authenticBrandingViews = {
    american_eagle_striped_racerback_coral_gray_S: ['front'],
    southpole_lace_up_top_red_L: ['front', 'side']
  };
  const clothingNote = {
    es: 'Fotografías de catálogo editadas con IA a partir de las prendas originales.',
    en: 'Catalog photos edited with AI from photographs of the garments.'
  };
  const clothingStock = {es: 'Nueva · 1 disponible', en: 'New · 1 available'};
  const mensStock = {es: 'Nuevo · 1 disponible', en: 'New · 1 available'};
  const mensPhotoNote = {
    es: 'Imágenes de catálogo editadas con IA a partir de las fotos originales, sobre maniquí invisible. La vista lateral y el ajuste son ilustrativos.',
    en: 'Ghost-mannequin catalog images edited with AI from the original photographs. The side view and displayed fit are illustrative.'
  };
  const fabricPhotoNote = {
    es: 'La foto de detalle muestra el tejido de la prenda real. Las vistas de frente, espalda y perfil son ilustraciones con maniquí invisible creadas con IA. El ajuste y el color pueden variar.',
    en: 'The close-up shows the actual fabric. The front, back and side views are AI-generated ghost-mannequin illustrations. Fit and color may vary.'
  };
  const underwearNote = {
    es: 'Visualización de catálogo sobre maniquí invisible, creada con IA a partir de las fotos originales. La forma y el ajuste mostrados son ilustrativos.',
    en: 'Ghost-mannequin catalog visualization created with AI from the original photographs. The displayed shape and fit are illustrative.'
  };
  const swimwearNote = {
    es: 'Visualizaciones de catálogo sobre maniquí invisible, creadas con IA a partir de las fotos originales. La vista lateral, las partes no visibles de la espalda y el ajuste son ilustrativos. El collage incluye una fotografía de la etiqueta original.',
    en: 'Ghost-mannequin catalog visualizations created with AI from the original photographs. The side view, unseen rear details, and displayed fit are illustrative. The collage includes a photograph of the original label.'
  };
  const annTaylorAskingPrice = 55;
  const noUnit = {es: '', en: ''};
  const noColor = {es: '', en: ''};

  const skirtPhotoNote = {
    es: 'Las vistas sobre maniquí invisible son ilustraciones con IA basadas en fotos de esta falda. El ajuste y la caída son aproximados. Las fotos originales enlazadas muestran la falda y su etiqueta.',
    en: 'The ghost-mannequin views are AI illustrations based on photos of this skirt. Fit and drape are approximate. The linked original photos show the skirt and its label.'
  };

  function skirtImages(prefix, originalViews) {
    const views = [
      ['collage', 'Collage', 'Collage'],
      ['front', 'Frente ilustrativo', 'Illustrative front'],
      ['back', 'Espalda ilustrativa', 'Illustrative back'],
      ['side', 'Lado ilustrativo', 'Illustrative side'],
      ...originalViews
    ];
    return views.map(([view, es, en]) => {
      const path = clothingFolder + prefix + '_' + view + '.webp' + (view === 'collage' ? '?v=' + collageVersion : '');
      return {src: path, full: path, label: {es, en}};
    });
  }

  function clothingImages(prefix, correctedFront) {
    const cover = clothingFolder + prefix + '_collage.webp?v=' + collageVersion;
    const front = clothingFolder + prefix + '_front';
    return [
      {
        src: cover,
        full: cover,
        label: {es: 'Collage', en: 'Collage'}
      },
      {
        src: front + '.webp',
        full: front + (correctedFront ? '_corrected' : '') + '.png',
        label: {es: 'Frente', en: 'Front'}
      },
      {
        src: clothingFolder + prefix + '_back.png',
        full: clothingFolder + prefix + '_back.png',
        label: {es: 'Espalda', en: 'Back'}
      },
      {
        src: clothingFolder + prefix + '_side.png',
        full: clothingFolder + prefix + '_side.png',
        label: {es: 'Lado', en: 'Side'}
      }
    ];
  }

  function productImages(folder, views, version) {
    return views.map(function (view) {
      const path = 'assets/products/' + folder + '/' + view[0] + (version ? '?v=' + version : '');
      return {src: path, full: path, label: {es: view[1], en: view[2]}};
    });
  }

  function garmentGallery(folder, includeLabel = true) {
    const views = [
      ['collage.webp?v=' + collageVersion, 'Collage', 'Collage'],
      ['front.webp', 'Frente', 'Front'],
      ['back.webp', 'Espalda', 'Back'],
      ['side.webp', 'Perfil ilustrativo', 'Illustrative side view']
    ];
    if (includeLabel) views.push(['label.webp', 'Etiqueta original', 'Original label']);
    return productImages('clothes/' + folder, views);
  }

  function studioClothingImages(prefix) {
    return [
      ['collage', 'Collage', 'Collage'],
      ['front', 'Frente', 'Front'],
      ['back', 'Espalda', 'Back'],
      ['side', 'Lado', 'Side']
    ].map(([view, es, en]) => {
      const revision = authenticBrandingViews[prefix]?.includes(view) ? '?v=' + authenticBrandingVersion : '';
      const path = clothingFolder + prefix + '_' + view + (view === 'collage' ? '.webp?v=' + collageVersion : '.png' + revision);
      return {src: path, full: path, label: {es, en}};
    });
  }

  function mensImages(prefix) {
    return [
      ['collage', 'Collage', 'Collage'],
      ['front', 'Frente', 'Front'],
      ['back', 'Espalda', 'Back'],
      ['side', 'Lado', 'Side']
    ].map(([view, es, en]) => {
      const path = clothingFolder + prefix + '_' + view + (view === 'collage' ? '.webp?v=' + collageVersion : '.png');
      return {src: path, full: path, label: {es, en}};
    });
  }

  function underwearImages(prefix, frontSuffix = 'front') {
    return [
      ['collage', 'Collage', 'Collage'],
      [frontSuffix, 'Frente', 'Front'],
      ['back', 'Espalda', 'Back'],
      ['side', 'Lado', 'Side']
    ].map(([view, es, en]) => {
      const path = clothingFolder + prefix + '_' + view + (view === 'collage' ? '.webp?v=' + collageVersion : '.png');
      return {src: path, full: path, label: {es, en}};
    });
  }


  // Gallery presentation is separate from the legacy source array; existing purchase
  // metadata and variant image indices continue to refer to the original photographs.
  // Crops are built from the committed source image at deployment; no new AI imagery.
  const galleryDetailSources = {
    "ann-navy-pleated-v": {
      "crops": [
        {
          "src": "assets/products/gallery-details/ann-navy-pleated-v/detail-1.webp",
          "full": "assets/products/gallery-details/ann-navy-pleated-v/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/ann-navy-pleated-v/collage.webp",
            "rect": [
              0.110849,
              0.658203,
              0.271226,
              0.816406
            ]
          }
        }
      ]
    },
    "ann-petite-blue-tab-blouse": {
      "crops": [
        {
          "src": "assets/products/gallery-details/ann-petite-blue-tab-blouse/detail-1.webp",
          "full": "assets/products/gallery-details/ann-petite-blue-tab-blouse/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/ann-petite-blue-tab-blouse/collage.webp",
            "rect": [
              0.099057,
              0.658203,
              0.283019,
              0.816406
            ]
          }
        }
      ]
    },
    "ann-plum-gold-brushstroke": {
      "crops": [
        {
          "src": "assets/products/gallery-details/ann-plum-gold-brushstroke/detail-1.webp",
          "full": "assets/products/gallery-details/ann-plum-gold-brushstroke/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/ann-plum-gold-brushstroke/collage.webp",
            "rect": [
              0.113208,
              0.658203,
              0.268868,
              0.816406
            ]
          }
        }
      ]
    },
    "jones-collection-fuchsia-draped-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/jones-collection-fuchsia-draped-top/detail-1.webp",
          "full": "assets/products/gallery-details/jones-collection-fuchsia-draped-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/jones-collection-fuchsia-draped-top/collage.webp",
            "rect": [
              0.054245,
              0.683594,
              0.330189,
              0.785156
            ]
          }
        }
      ]
    },
    "jones-collection-black-sequin-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/jones-collection-black-sequin-top/detail-1.webp",
          "full": "assets/products/gallery-details/jones-collection-black-sequin-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/jones-collection-black-sequin-top/collage.webp",
            "rect": [
              0.054245,
              0.669922,
              0.330189,
              0.798828
            ]
          }
        }
      ]
    },
    "nyco-knit-cuff-blouse": {
      "crops": [
        {
          "src": "assets/products/gallery-details/nyco-knit-cuff-blouse/detail-1.webp",
          "full": "assets/products/gallery-details/nyco-knit-cuff-blouse/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/nyco-knit-cuff-blouse/collage.webp",
            "rect": [
              0.066038,
              0.697266,
              0.365566,
              0.763672
            ]
          }
        }
      ]
    },
    "ann-taylor-abstract-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/ann-taylor-abstract-top/detail-1.webp",
          "full": "assets/products/gallery-details/ann-taylor-abstract-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/ann-taylor-abstract-top/collage.webp",
            "rect": [
              0.153659,
              0.667969,
              0.358537,
              0.830078
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/ann-taylor-abstract-top/detail-2.webp",
          "full": "assets/products/gallery-details/ann-taylor-abstract-top/detail-2.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/ann-taylor-abstract-top/collage.webp",
            "rect": [
              0.641463,
              0.669922,
              0.843902,
              0.830078
            ]
          }
        }
      ]
    },
    "jones-new-york-signature-black-white": {
      "crops": [
        {
          "src": "assets/products/gallery-details/jones-new-york-signature-black-white/detail-1.webp",
          "full": "assets/products/gallery-details/jones-new-york-signature-black-white/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/jones-new-york-signature-black-white/collage.webp",
            "rect": [
              0.24878,
              0.65625,
              0.426829,
              0.796875
            ]
          }
        }
      ]
    },
    "st-johns-bay-striped-sweater": {
      "crops": [
        {
          "src": "assets/products/gallery-details/st-johns-bay-striped-sweater/detail-1.webp",
          "full": "assets/products/gallery-details/st-johns-bay-striped-sweater/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/st-johns-bay-striped-sweater/collage.webp",
            "rect": [
              0.193359,
              0.761719,
              0.380859,
              0.882813
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/st-johns-bay-striped-sweater/detail-2.webp",
          "full": "assets/products/gallery-details/st-johns-bay-striped-sweater/detail-2.webp",
          "label": {
            "es": "Detalle del tejido",
            "en": "Fabric detail"
          },
          "crop": {
            "source": "assets/products/clothes/st-johns-bay-striped-sweater/collage.webp",
            "rect": [
              0.753906,
              0.765625,
              0.863281,
              0.875
            ]
          }
        }
      ]
    },
    "c9-purple-waist-pants": {
      "crops": [
        {
          "src": "assets/products/gallery-details/c9-purple-waist-pants/detail-1.webp",
          "full": "assets/products/gallery-details/c9-purple-waist-pants/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/c9-purple-waist-pants/collage.webp",
            "rect": [
              0.25122,
              0.710938,
              0.421951,
              0.847656
            ]
          }
        }
      ]
    },
    "levis-demi-curve-jeans": {
      "crops": [
        {
          "src": "assets/products/gallery-details/levis-demi-curve-jeans/detail-1.webp",
          "full": "assets/products/gallery-details/levis-demi-curve-jeans/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/levis-demi-curve-jeans/collage.webp",
            "rect": [
              0.35363,
              0.697266,
              0.686183,
              0.769531
            ]
          }
        }
      ]
    },
    "ann-taylor-plum-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/ann-taylor-plum-top/detail-1.webp",
          "full": "assets/products/gallery-details/ann-taylor-plum-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/ann-taylor-plum-top/collage.webp",
            "rect": [
              0.153659,
              0.669922,
              0.360976,
              0.833984
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/ann-taylor-plum-top/detail-2.webp",
          "full": "assets/products/gallery-details/ann-taylor-plum-top/detail-2.webp",
          "label": {
            "es": "Detalle de costura",
            "en": "Seam detail"
          },
          "crop": {
            "source": "assets/products/clothes/ann-taylor-plum-top/collage.webp",
            "rect": [
              0.639024,
              0.669922,
              0.846341,
              0.833984
            ]
          }
        }
      ]
    },
    "princess-graphic-tee": {
      "crops": [
        {
          "src": "assets/products/gallery-details/princess-graphic-tee/detail-1.webp",
          "full": "assets/products/gallery-details/princess-graphic-tee/detail-1.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/clothes/princess-tee/collage.webp",
            "rect": [
              0.658537,
              0.658203,
              0.94878,
              0.779297
            ]
          }
        }
      ]
    },
    "circo-red-skirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/circo-red-skirt/detail-1.webp",
          "full": "assets/products/gallery-details/circo-red-skirt/detail-1.webp",
          "label": {
            "es": "Detalle del lazo",
            "en": "Bow detail"
          },
          "crop": {
            "source": "assets/products/clothes/circo-red-skirt/collage.webp",
            "rect": [
              0.048828,
              0.855469,
              0.126953,
              0.935547
            ]
          }
        }
      ]
    },
    "jenni-check-lounge-pants": {
      "extra": [
        {
          "src": "assets/products/clothes/jenni-check-lounge/label.webp",
          "full": "assets/products/clothes/jenni-check-lounge/label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ]
    },
    "bcx-black-pinstripe-flared-trousers-size-3": {
      "extra": [
        {
          "src": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_label.jpeg",
          "full": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_label.jpeg",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/bcx-black-pinstripe-flared-trousers-size-3/detail-1.webp",
          "full": "assets/products/gallery-details/bcx-black-pinstripe-flared-trousers-size-3/detail-1.webp",
          "label": {
            "es": "Detalle del cierre",
            "en": "Fastening detail"
          },
          "crop": {
            "source": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_collage.webp",
            "rect": [
              0.795122,
              0.525391,
              0.958537,
              0.644531
            ]
          }
        }
      ]
    },
    "bebe-leopard-side-zip-skirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-leopard-side-zip-skirt/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-leopard-side-zip-skirt/detail-1.webp",
          "label": {
            "es": "Detalle del cierre",
            "en": "Fastening detail"
          },
          "crop": {
            "source": "assets/products/clothes/bebe_leopard_side_zip_skirt_S_collage.webp",
            "rect": [
              0.361328,
              0.855469,
              0.441406,
              0.935547
            ]
          }
        }
      ]
    },
    "bebe-abstract-print-skirt-m": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-abstract-print-skirt-m/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-abstract-print-skirt-m/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/clothes/bebe_abstract_print_skirt_M_collage.webp",
            "rect": [
              0.359375,
              0.855469,
              0.441406,
              0.935547
            ]
          }
        }
      ]
    },
    "victorias-secret-new-york-heart-cardholder": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-new-york-heart-cardholder/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-new-york-heart-cardholder/detail-1.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original tag"
          },
          "crop": {
            "source": "assets/products/accessories/vs_pink_cardholder_collage.webp",
            "rect": [
              0.707317,
              0.636719,
              0.890244,
              0.78125
            ]
          }
        }
      ]
    },
    "old-navy-magenta-floral-bikini-set": {
      "extra": [
        {
          "src": "assets/products/source-details/old-navy-floral-bikini-original-label.png",
          "full": "assets/products/source-details/old-navy-floral-bikini-original-label.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ]
    },
    "decree-red-brown-floral-bikini-set": {
      "extra": [
        {
          "src": "assets/products/source-details/decree-bikini-original-label-upright.png",
          "full": "assets/products/source-details/decree-bikini-original-label-upright.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        },
        {
          "src": "assets/products/source-details/decree-bikini-brand-tag-upright.png",
          "full": "assets/products/source-details/decree-bikini-brand-tag-upright.png",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "old-navy-brown-string-bikini-set": {
      "extra": [
        {
          "src": "assets/products/source-details/old-navy-brown-bikini-original-label.png",
          "full": "assets/products/source-details/old-navy-brown-bikini-original-label.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ]
    },
    "american-eagle-favorite-t-long-sleeve": {
      "extra": [
        {
          "src": "assets/products/source-details/american-eagle-favorite-t-label.png",
          "full": "assets/products/source-details/american-eagle-favorite-t-label.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ]
    },
    "american-eagle-striped-racerback-tank": {
      "extra": [
        {
          "src": "assets/products/source-details/american-eagle-racerback-label.png",
          "full": "assets/products/source-details/american-eagle-racerback-label.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        },
        {
          "src": "assets/products/source-details/american-eagle-racerback-size-tag.png",
          "full": "assets/products/source-details/american-eagle-racerback-size-tag.png",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "southpole-red-lace-up-top": {
      "extra": [
        {
          "src": "assets/products/source-details/southpole-original-label.png",
          "full": "assets/products/source-details/southpole-original-label.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        },
        {
          "src": "assets/products/source-details/southpole-original-chest-print.png",
          "full": "assets/products/source-details/southpole-original-chest-print.png",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "bebe-red-slashed-back-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-red-slashed-back-top/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-red-slashed-back-top/detail-1.webp",
          "label": {
            "es": "Detalle del diseño",
            "en": "Design detail"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_slashed_back_top_red_L_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-red-slashed-back-top/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-red-slashed-back-top/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_slashed_back_top_red_L_collage.webp",
            "rect": [
              0.420354,
              0.748047,
              0.49115,
              0.845703
            ]
          }
        }
      ]
    },
    "bebe-white-slashed-back-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-white-slashed-back-top/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-white-slashed-back-top/detail-1.webp",
          "label": {
            "es": "Detalle del diseño",
            "en": "Design detail"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_slashed_back_top_white_L_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-white-slashed-back-top/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-white-slashed-back-top/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_slashed_back_top_white_L_collage.webp",
            "rect": [
              0.415929,
              0.748047,
              0.495575,
              0.845703
            ]
          }
        }
      ]
    },
    "american-eagle-marled-knit-top": {
      "extra": [
        {
          "src": "assets/products/source-details/american-eagle-knit-label.png",
          "full": "assets/products/source-details/american-eagle-knit-label.png",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ]
    },
    "bebe-white-pinstripe-trousers": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-white-pinstripe-trousers/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-white-pinstripe-trousers/detail-1.webp",
          "label": {
            "es": "Detalle del bolsillo",
            "en": "Pocket detail"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_pinstripe_trousers_white_M_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-white-pinstripe-trousers/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-white-pinstripe-trousers/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_pinstripe_trousers_white_M_collage.webp",
            "rect": [
              0.420354,
              0.748047,
              0.493363,
              0.845703
            ]
          }
        }
      ]
    },
    "bebe-white-studded-cutout-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-white-studded-cutout-top/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-white-studded-cutout-top/detail-1.webp",
          "label": {
            "es": "Detalle de los adornos",
            "en": "Embellishment detail"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_studded_cutout_top_white_S_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-white-studded-cutout-top/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-white-studded-cutout-top/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_studded_cutout_top_white_S_collage.webp",
            "rect": [
              0.415929,
              0.748047,
              0.497788,
              0.845703
            ]
          }
        }
      ]
    },
    "bebe-black-studded-cutout-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-black-studded-cutout-top/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-black-studded-cutout-top/detail-1.webp",
          "label": {
            "es": "Detalle de los adornos",
            "en": "Embellishment detail"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_studded_cutout_top_black_M_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-black-studded-cutout-top/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-black-studded-cutout-top/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_studded_cutout_top_black_M_collage.webp",
            "rect": [
              0.415929,
              0.748047,
              0.497788,
              0.845703
            ]
          }
        }
      ]
    },
    "pink-vneck-tshirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-vneck-tshirt/detail-1.webp",
          "full": "assets/products/gallery-details/pink-vneck-tshirt/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_pink_tshirt_white_L_collage.webp",
            "rect": [
              0.15122,
              0.636719,
              0.365854,
              0.8125
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-vneck-tshirt/detail-2.webp",
          "full": "assets/products/gallery-details/pink-vneck-tshirt/detail-2.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_pink_tshirt_white_L_collage.webp",
            "rect": [
              0.634146,
              0.636719,
              0.85122,
              0.8125
            ]
          }
        }
      ]
    },
    "bebe-snakeskin-skirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-snakeskin-skirt/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-snakeskin-skirt/detail-1.webp",
          "label": {
            "es": "Detalle de los adornos",
            "en": "Embellishment detail"
          },
          "crop": {
            "source": "assets/products/clothes/bebe_skirt_snakeskin_S_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-snakeskin-skirt/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-snakeskin-skirt/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/bebe_skirt_snakeskin_S_collage.webp",
            "rect": [
              0.409292,
              0.748047,
              0.506637,
              0.845703
            ]
          }
        }
      ]
    },
    "bebe-sequin-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/bebe-sequin-top/detail-1.webp",
          "full": "assets/products/gallery-details/bebe-sequin-top/detail-1.webp",
          "label": {
            "es": "Detalle de los adornos",
            "en": "Embellishment detail"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_sequin_tube_top_red_S_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/bebe-sequin-top/detail-2.webp",
          "full": "assets/products/gallery-details/bebe-sequin-top/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/2b_bebe_sequin_tube_top_red_S_collage.webp",
            "rect": [
              0.411504,
              0.748047,
              0.502212,
              0.845703
            ]
          }
        }
      ]
    },
    "papaya-peplum-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/papaya-peplum-top/detail-1.webp",
          "full": "assets/products/gallery-details/papaya-peplum-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/papaya_peplum_top_coral_red_S_collage.webp",
            "rect": [
              0.17759,
              0.787109,
              0.391121,
              0.871094
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/papaya-peplum-top/detail-2.webp",
          "full": "assets/products/gallery-details/papaya-peplum-top/detail-2.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/papaya_peplum_top_coral_red_S_collage.webp",
            "rect": [
              0.486258,
              0.777344,
              0.598309,
              0.880859
            ]
          }
        }
      ]
    },
    "xoxo-animal-print-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/xoxo-animal-print-top/detail-1.webp",
          "full": "assets/products/gallery-details/xoxo-animal-print-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/xoxo_animal_print_top_red_black_M_collage.webp",
            "rect": [
              0.211416,
              0.769531,
              0.357294,
              0.886719
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/xoxo-animal-print-top/detail-2.webp",
          "full": "assets/products/gallery-details/xoxo-animal-print-top/detail-2.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/xoxo_animal_print_top_red_black_M_collage.webp",
            "rect": [
              0.490486,
              0.777344,
              0.598309,
              0.878906
            ]
          }
        }
      ]
    },
    "planet-gold-strapless-top": {
      "crops": [
        {
          "src": "assets/products/gallery-details/planet-gold-strapless-top/detail-1.webp",
          "full": "assets/products/gallery-details/planet-gold-strapless-top/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/planet_gold_couture_strapless_top_black_S_collage.webp",
            "rect": [
              0.188161,
              0.769531,
              0.382664,
              0.886719
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/planet-gold-strapless-top/detail-2.webp",
          "full": "assets/products/gallery-details/planet-gold-strapless-top/detail-2.webp",
          "label": {
            "es": "Detalle del cuello",
            "en": "Neckline detail"
          },
          "crop": {
            "source": "assets/products/clothes/planet_gold_couture_strapless_top_black_S_collage.webp",
            "rect": [
              0.488372,
              0.777344,
              0.598309,
              0.880859
            ]
          }
        }
      ]
    },
    "victorias-secret-navy-logo-underwear": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-navy-logo-underwear/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-navy-logo-underwear/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_logo_waistband_underwear_navy_M_collage.webp",
            "rect": [
              0.107317,
              0.636719,
              0.317073,
              0.804688
            ]
          }
        }
      ]
    },
    "victorias-secret-white-lace-underwear": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-white-lace-underwear/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-white-lace-underwear/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_lace_trim_underwear_white_M_collage.webp",
            "rect": [
              0.107317,
              0.636719,
              0.317073,
              0.804688
            ]
          }
        }
      ]
    },
    "victorias-secret-heart-print-underwear": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-heart-print-underwear/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-heart-print-underwear/detail-1.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_heart_print_underwear_blush_M_collage.webp",
            "rect": [
              0.107317,
              0.636719,
              0.317073,
              0.804688
            ]
          }
        }
      ]
    },
    "victorias-secret-pink-logo-underwear": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-pink-logo-underwear/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-pink-logo-underwear/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_logo_waistband_underwear_pink_M_collage.webp",
            "rect": [
              0.107317,
              0.636719,
              0.317073,
              0.804688
            ]
          }
        }
      ]
    },
    "victorias-secret-black-lace-underwear": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-black-lace-underwear/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-black-lace-underwear/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_lace_trim_underwear_black_M_collage.webp",
            "rect": [
              0.107317,
              0.636719,
              0.317073,
              0.804688
            ]
          }
        }
      ]
    },
    "victorias-secret-black-logo-underwear": {
      "crops": [
        {
          "src": "assets/products/gallery-details/victorias-secret-black-logo-underwear/detail-1.webp",
          "full": "assets/products/gallery-details/victorias-secret-black-logo-underwear/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/clothes/victorias_secret_logo_waistband_underwear_black_M_collage.webp",
            "rect": [
              0.107317,
              0.636719,
              0.317073,
              0.804688
            ]
          }
        }
      ]
    },
    "merona-striped-polo": {
      "crops": [
        {
          "src": "assets/products/gallery-details/merona-striped-polo/detail-1.webp",
          "full": "assets/products/gallery-details/merona-striped-polo/detail-1.webp",
          "label": {
            "es": "Detalle del cuello",
            "en": "Neckline detail"
          },
          "crop": {
            "source": "assets/products/clothes/merona_striped_polo_navy_L_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/merona-striped-polo/detail-2.webp",
          "full": "assets/products/gallery-details/merona-striped-polo/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/merona_striped_polo_navy_L_collage.webp",
            "rect": [
              0.380531,
              0.748047,
              0.533186,
              0.845703
            ]
          }
        }
      ]
    },
    "kirkland-gingham-dress-shirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/kirkland-gingham-dress-shirt/detail-1.webp",
          "full": "assets/products/gallery-details/kirkland-gingham-dress-shirt/detail-1.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/kirkland-gingham-dress-shirt/detail-2.webp",
          "full": "assets/products/gallery-details/kirkland-gingham-dress-shirt/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.webp",
            "rect": [
              0.387168,
              0.748047,
              0.526549,
              0.845703
            ]
          }
        }
      ]
    },
    "club-room-plaid-dress-shirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/club-room-plaid-dress-shirt/detail-1.webp",
          "full": "assets/products/gallery-details/club-room-plaid-dress-shirt/detail-1.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/club_room_estate_plaid_shirt_green_16_5_32_33_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/club-room-plaid-dress-shirt/detail-2.webp",
          "full": "assets/products/gallery-details/club-room-plaid-dress-shirt/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/club_room_estate_plaid_shirt_green_16_5_32_33_collage.webp",
            "rect": [
              0.340708,
              0.748047,
              0.570796,
              0.845703
            ]
          }
        }
      ]
    },
    "van-heusen-windowpane-dress-shirt": {
      "crops": [
        {
          "src": "assets/products/gallery-details/van-heusen-windowpane-dress-shirt/detail-1.webp",
          "full": "assets/products/gallery-details/van-heusen-windowpane-dress-shirt/detail-1.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/clothes/van_heusen_windowpane_shirt_blue_M_collage.webp",
            "rect": [
              0.106195,
              0.748047,
              0.214602,
              0.845703
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/van-heusen-windowpane-dress-shirt/detail-2.webp",
          "full": "assets/products/gallery-details/van-heusen-windowpane-dress-shirt/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/clothes/van_heusen_windowpane_shirt_blue_M_collage.webp",
            "rect": [
              0.40708,
              0.748047,
              0.506637,
              0.845703
            ]
          }
        }
      ]
    },
    "lancome-estuche": {
      "crops": [
        {
          "src": "assets/products/gallery-details/lancome-estuche/detail-1.webp",
          "full": "assets/products/gallery-details/lancome-estuche/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/beauty/lancome-case/collage.webp",
            "rect": [
              0.734146,
              0.603516,
              0.92439,
              0.757813
            ]
          }
        }
      ]
    },
    "lancome-ribete-rojo": {
      "crops": [
        {
          "src": "assets/products/gallery-details/lancome-ribete-rojo/detail-1.webp",
          "full": "assets/products/gallery-details/lancome-ribete-rojo/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/beauty/lancome-red-trim/collage.webp",
            "rect": [
              0.734146,
              0.603516,
              0.92439,
              0.757813
            ]
          }
        }
      ]
    },
    "aeropostale-canvas-tote-colors": {
      "extra": [
        {
          "src": "assets/products/accessories/aeropostale-canvas-totes/verde-detail.webp",
          "full": "assets/products/accessories/aeropostale-canvas-totes/verde-detail.webp",
          "label": {
            "es": "Verde salvia · detalle",
            "en": "Sage green · detail"
          }
        },
        {
          "src": "assets/products/accessories/aeropostale-canvas-totes/amarillo-detail.webp",
          "full": "assets/products/accessories/aeropostale-canvas-totes/amarillo-detail.webp",
          "label": {
            "es": "Amarillo · detalle",
            "en": "Yellow · detail"
          }
        },
        {
          "src": "assets/products/accessories/aeropostale-canvas-totes/gris-detail.webp",
          "full": "assets/products/accessories/aeropostale-canvas-totes/gris-detail.webp",
          "label": {
            "es": "Gris pizarra · detalle",
            "en": "Slate gray · detail"
          }
        }
      ]
    },
    "aeropostale-athletic-cream-brown-tote": {
      "extra": [
        {
          "src": "assets/products/accessories/aero-athletic/detail.webp",
          "full": "assets/products/accessories/aero-athletic/detail.webp",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        },
        {
          "src": "assets/products/accessories/aero-athletic/label.webp",
          "full": "assets/products/accessories/aero-athletic/label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ]
    },
    "pink-eat-sleep-beach-tote": {
      "extra": [
        {
          "src": "assets/products/accessories/pink-beach/back.webp",
          "full": "assets/products/accessories/pink-beach/back.webp",
          "label": {
            "es": "Estampado del bolso · foto original",
            "en": "Printed panel · original photo"
          }
        },
        {
          "src": "assets/products/accessories/pink-beach/detail.webp",
          "full": "assets/products/accessories/pink-beach/detail.webp",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "croft-barrow-classic-fit-grey-trousers-36x32": {
      "crops": [
        {
          "src": "assets/products/gallery-details/croft-barrow-classic-fit-grey-trousers-36x32/fabric.webp",
          "full": "assets/products/gallery-details/croft-barrow-classic-fit-grey-trousers-36x32/fabric.webp",
          "label": {
            "es": "Tela y pliegues delanteros · foto real",
            "en": "Fabric and front pleats · actual photo"
          },
          "crop": {
            "source": "assets/products/accessories-batch/croft-barrow-classic-fit-grey-trousers-36x32/original-1.webp",
            "rect": [
              0.3255,
              0.08333,
              0.6858,
              0.3711
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/croft-barrow-classic-fit-grey-trousers-36x32/detail-1.webp",
          "full": "assets/products/gallery-details/croft-barrow-classic-fit-grey-trousers-36x32/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/ghost-studio-dec03/croft-barrow-classic-fit-grey-trousers-36x32/collage.webp",
            "rect": [
              0.130859,
              0.830078,
              0.210938,
              0.949219
            ]
          }
        }
      ]
    },
    "covington-beige-ribbed-halfzip-sweater-m": {
      "crops": [
        {
          "src": "assets/products/gallery-details/covington-beige-ribbed-halfzip-sweater-m/fabric.webp",
          "full": "assets/products/gallery-details/covington-beige-ribbed-halfzip-sweater-m/fabric.webp",
          "label": {
            "es": "Punto acanalado y cierre · foto real",
            "en": "Ribbed knit and zipper · actual photo"
          },
          "crop": {
            "source": "assets/products/accessories-batch/covington-beige-ribbed-halfzip-sweater-m/original-2.webp",
            "rect": [
              0.06,
              0.34,
              0.94,
              0.99
            ]
          }
        }
      ]
    },
    "tricots-raphael-charcoal-sweater-m": {
      "crops": [
        {
          "src": "assets/products/gallery-details/tricots-raphael-charcoal-sweater-m/fabric.webp",
          "full": "assets/products/gallery-details/tricots-raphael-charcoal-sweater-m/fabric.webp",
          "label": {
            "es": "Tejido y cuello acanalado · foto real",
            "en": "Knit and ribbed collar · actual photo"
          },
          "crop": {
            "source": "assets/products/mens-dec03/tricots-raphael-charcoal-sweater-m/original-2.webp",
            "rect": [
              0.1,
              0.4,
              0.9,
              0.922
            ]
          }
        }
      ]
    },
    "dockers-colorblock-sweater-sc": {
      "crops": [
        {
          "src": "assets/products/gallery-details/dockers-colorblock-sweater-sc/fabric.webp",
          "full": "assets/products/gallery-details/dockers-colorblock-sweater-sc/fabric.webp",
          "label": {
            "es": "Punto y cuello redondo · foto real",
            "en": "Knit and crewneck · actual photo"
          },
          "crop": {
            "source": "assets/products/mens-dec03/dockers-colorblock-sweater-sc/original-2.webp",
            "rect": [
              0.1,
              0.275,
              0.9,
              0.93
            ]
          }
        }
      ]
    },
    "tunnel-homme-fleece-vest-xl": {
      "crops": [
        {
          "src": "assets/products/gallery-details/tunnel-homme-fleece-vest-xl/fabric.webp",
          "full": "assets/products/gallery-details/tunnel-homme-fleece-vest-xl/fabric.webp",
          "label": {
            "es": "Tela polar del cuello · foto real",
            "en": "Fleece collar · actual photo"
          },
          "crop": {
            "source": "assets/products/mens-dec03/tunnel-homme-fleece-vest-xl/original-2.webp",
            "rect": [
              0.05,
              0.19,
              0.91,
              0.532
            ]
          }
        }
      ]
    },
    "vs-navy-boyshort-small": {
      "extra": [
        {
          "src": "assets/products/clothes/underwear-new-small/vs-navy-small/label.webp",
          "full": "assets/products/clothes/underwear-new-small/vs-navy-small/label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        },
        {
          "src": "assets/products/clothes/underwear-new-small/vs-navy-small/detalle.webp",
          "full": "assets/products/clothes/underwear-new-small/vs-navy-small/detalle.webp",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "vs-purple-floral-lace-small": {
      "extra": [
        {
          "src": "assets/products/clothes/underwear-new-small/vs-purple-lace-small/label.webp",
          "full": "assets/products/clothes/underwear-new-small/vs-purple-lace-small/label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        },
        {
          "src": "assets/products/clothes/underwear-new-small/vs-purple-lace-small/detalle.webp",
          "full": "assets/products/clothes/underwear-new-small/vs-purple-lace-small/detalle.webp",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "pink-lilac-selfie-love-small": {
      "extra": [
        {
          "src": "assets/products/clothes/underwear-new-small/pink-selfie-love-small/label.webp",
          "full": "assets/products/clothes/underwear-new-small/pink-selfie-love-small/label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        },
        {
          "src": "assets/products/clothes/underwear-new-small/pink-selfie-love-small/detalle.webp",
          "full": "assets/products/clothes/underwear-new-small/pink-selfie-love-small/detalle.webp",
          "label": {
            "es": "Detalle de la prenda · foto original",
            "en": "Garment detail · original photo"
          }
        }
      ]
    },
    "vs-raspberry-shortie-medium": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/vs-raspberry-shortie-medium/detail-1.webp",
          "full": "assets/products/gallery-details/vs-raspberry-shortie-medium/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/collage.webp",
            "rect": [
              0.484375,
              0.638672,
              0.955078,
              0.738281
            ]
          }
        }
      ]
    },
    "vs-mauve-floral-lace-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/vs-mauve-floral-lace-small/detail-1.webp",
          "full": "assets/products/gallery-details/vs-mauve-floral-lace-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/collage.webp",
            "rect": [
              0.640625,
              0.625,
              0.800781,
              0.75
            ]
          }
        }
      ]
    },
    "pink-powder-blue-lace-hipster-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-powder-blue-lace-hipster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-powder-blue-lace-hipster-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/collage.webp",
            "rect": [
              0.673828,
              0.625,
              0.765625,
              0.75
            ]
          }
        }
      ]
    },
    "pink-blush-dog-cheekster-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-blush-dog-cheekster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-blush-dog-cheekster-small/detail-1.webp",
          "label": {
            "es": "Detalle del logotipo",
            "en": "Logo detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/collage-ghost-v2.webp",
            "rect": [
              0.072266,
              0.633053,
              0.326172,
              0.983193
            ]
          }
        }
      ]
    },
    "pink-cocoa-gold-stars-lace-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-cocoa-gold-stars-lace-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-cocoa-gold-stars-lace-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/collage.webp",
            "rect": [
              0.714844,
              0.669922,
              0.988281,
              0.943359
            ]
          }
        }
      ]
    },
    "pink-pastel-tie-dye-lace-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-pastel-tie-dye-lace-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-pastel-tie-dye-lace-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/collage.webp",
            "rect": [
              0.554688,
              0.455078,
              0.775391,
              0.675781
            ]
          }
        }
      ]
    },
    "pink-red-love-pink-lace-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-red-love-pink-lace-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-red-love-pink-lace-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/collage.webp",
            "rect": [
              0.740234,
              0.25,
              0.986328,
              0.496094
            ]
          }
        }
      ]
    },
    "pink-zebra-bow-lace-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-zebra-bow-lace-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-zebra-bow-lace-small/detail-1.webp",
          "label": {
            "es": "Detalle del lazo",
            "en": "Bow detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/collage-details.webp",
            "rect": [
              0.021951,
              0.726563,
              0.363415,
              0.914063
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-zebra-bow-lace-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-zebra-bow-lace-small/detail-2.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/collage-details.webp",
            "rect": [
              0.67561,
              0.726563,
              0.97561,
              0.914063
            ]
          }
        }
      ]
    },
    "pink-red-dog-lace-cheekster-small": {
      "extra": [
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/reference-label.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/reference-label.webp",
          "label": {
            "es": "Etiqueta original",
            "en": "Original label"
          }
        }
      ],
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-red-dog-lace-cheekster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-red-dog-lace-cheekster-small/detail-1.webp",
          "label": {
            "es": "Detalle del logotipo",
            "en": "Logo detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/collage.webp",
            "rect": [
              0.746094,
              0.367188,
              0.986328,
              0.609375
            ]
          }
        }
      ]
    },
    "pink-purple-love-pink-thong-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-purple-love-pink-thong-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-purple-love-pink-thong-small/detail-1.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/collage-details.webp",
            "rect": [
              0.04878,
              0.683594,
              0.314634,
              0.896484
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-purple-love-pink-thong-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-purple-love-pink-thong-small/detail-2.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/collage-details.webp",
            "rect": [
              0.368293,
              0.683594,
              0.631707,
              0.896484
            ]
          }
        }
      ]
    },
    "pink-coral-too-much-fun-thong-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-coral-too-much-fun-thong-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-coral-too-much-fun-thong-small/detail-1.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/collage-details.webp",
            "rect": [
              0.031707,
              0.683594,
              0.336585,
              0.898438
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-coral-too-much-fun-thong-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-coral-too-much-fun-thong-small/detail-2.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/collage-details.webp",
            "rect": [
              0.665854,
              0.683594,
              0.970732,
              0.898438
            ]
          }
        }
      ]
    },
    "pink-multicolor-lace-vstring-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-multicolor-lace-vstring-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-multicolor-lace-vstring-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/collage-owner-rear-v4.svg",
            "rect": [
              0.034146,
              0.720703,
              0.329268,
              0.894531
            ],
            "embedded": 0
          }
        },
        {
          "src": "assets/products/gallery-details/pink-multicolor-lace-vstring-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-multicolor-lace-vstring-small/detail-2.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/collage-owner-rear-v4.svg",
            "rect": [
              0.346341,
              0.720703,
              0.641463,
              0.894531
            ],
            "embedded": 0
          }
        }
      ]
    },
    "pink-turquoise-rhinestone-vstring-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-turquoise-rhinestone-vstring-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-turquoise-rhinestone-vstring-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/collage-construction-fix.jpg",
            "rect": [
              0.034146,
              0.720703,
              0.329268,
              0.894531
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-turquoise-rhinestone-vstring-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-turquoise-rhinestone-vstring-small/detail-2.webp",
          "label": {
            "es": "Detalle de los adornos",
            "en": "Embellishment detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/collage-construction-fix.jpg",
            "rect": [
              0.346341,
              0.720703,
              0.641463,
              0.894531
            ]
          }
        }
      ]
    },
    "pink-peach-floral-lace-thong-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-peach-floral-lace-thong-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-peach-floral-lace-thong-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/collage-lace-vertical-v2.jpg",
            "rect": [
              0.034146,
              0.720703,
              0.329268,
              0.894531
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-peach-floral-lace-thong-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-peach-floral-lace-thong-small/detail-2.webp",
          "label": {
            "es": "Detalle del logotipo",
            "en": "Logo detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/collage-lace-vertical-v2.jpg",
            "rect": [
              0.660976,
              0.720703,
              0.953659,
              0.894531
            ]
          }
        }
      ]
    },
    "pink-lilac-white-striped-boyshort-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-lilac-white-striped-boyshort-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-lilac-white-striped-boyshort-small/detail-1.webp",
          "label": {
            "es": "Detalle del logotipo",
            "en": "Logo detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/collage-details.webp",
            "rect": [
              0.092683,
              0.685547,
              0.295122,
              0.849609
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-lilac-white-striped-boyshort-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-lilac-white-striped-boyshort-small/detail-2.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/collage-details.webp",
            "rect": [
              0.397561,
              0.685547,
              0.6,
              0.849609
            ]
          }
        }
      ]
    },
    "pink-green-gimme-more-boyshort-xs": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-green-gimme-more-boyshort-xs/detail-1.webp",
          "full": "assets/products/gallery-details/pink-green-gimme-more-boyshort-xs/detail-1.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/collage.jpg",
            "rect": [
              0.041463,
              0.710938,
              0.334146,
              0.857422
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-green-gimme-more-boyshort-xs/detail-2.webp",
          "full": "assets/products/gallery-details/pink-green-gimme-more-boyshort-xs/detail-2.webp",
          "label": {
            "es": "Detalle del lazo",
            "en": "Bow detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/collage.jpg",
            "rect": [
              0.356098,
              0.685547,
              0.646341,
              0.880859
            ]
          }
        }
      ]
    },
    "pink-orange-heather-lace-back-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-orange-heather-lace-back-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-orange-heather-lace-back-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/collage.jpg",
            "rect": [
              0.356098,
              0.685547,
              0.646341,
              0.880859
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-orange-heather-lace-back-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-orange-heather-lace-back-small/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/collage.jpg",
            "rect": [
              0.668293,
              0.738281,
              0.960976,
              0.832031
            ]
          }
        }
      ]
    },
    "pink-black-white-tiedye-hipster-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-black-white-tiedye-hipster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-black-white-tiedye-hipster-small/detail-1.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/collage.jpg",
            "rect": [
              0.041463,
              0.685547,
              0.334146,
              0.880859
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/pink-black-white-tiedye-hipster-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-black-white-tiedye-hipster-small/detail-2.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/collage.jpg",
            "rect": [
              0.668293,
              0.703125,
              0.960976,
              0.867188
            ]
          }
        }
      ]
    },
    "pink-terracotta-hipster-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-terracotta-hipster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-terracotta-hipster-small/detail-1.webp",
          "label": {
            "es": "Detalle del logotipo",
            "en": "Logo detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/collage-details-clean-v3.svg",
            "rect": null,
            "embedded": 4
          }
        },
        {
          "src": "assets/products/gallery-details/pink-terracotta-hipster-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-terracotta-hipster-small/detail-2.webp",
          "label": {
            "es": "Detalle de costura",
            "en": "Seam detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/collage-details-clean-v3.svg",
            "rect": null,
            "embedded": 6
          }
        }
      ]
    },
    "pink-black-floral-lace-trim-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-black-floral-lace-trim-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-black-floral-lace-trim-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/collage-details-clean-v3.svg",
            "rect": null,
            "embedded": 4
          }
        },
        {
          "src": "assets/products/gallery-details/pink-black-floral-lace-trim-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-black-floral-lace-trim-small/detail-2.webp",
          "label": {
            "es": "Detalle de costura",
            "en": "Seam detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/collage-details-clean-v3.svg",
            "rect": null,
            "embedded": 6
          }
        }
      ]
    },
    "pink-do-you-girl-rose-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-do-you-girl-rose-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-do-you-girl-rose-small/detail-1.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/collage.svg",
            "rect": null,
            "embedded": 4
          }
        },
        {
          "src": "assets/products/gallery-details/pink-do-you-girl-rose-small/detail-2.webp",
          "full": "assets/products/gallery-details/pink-do-you-girl-rose-small/detail-2.webp",
          "label": {
            "es": "Detalle de costura",
            "en": "Seam detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/collage.svg",
            "rect": null,
            "embedded": 6
          }
        }
      ]
    },
    "pink-black-logo-waist-lace-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-black-logo-waist-lace-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-black-logo-waist-lace-small/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/collage.jpg",
            "rect": [
              0.097619,
              0.716797,
              0.254762,
              0.84375
            ]
          }
        }
      ]
    },
    "pink-black-floral-waistband-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-black-floral-waistband-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-black-floral-waistband-small/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/collage.jpg",
            "rect": [
              0.078629,
              0.697266,
              0.322581,
              0.935547
            ]
          }
        }
      ]
    },
    "pink-leopard-bows-cheekster-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-leopard-bows-cheekster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-leopard-bows-cheekster-small/detail-1.webp",
          "label": {
            "es": "Detalle del estampado",
            "en": "Print detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/collage.jpg",
            "rect": [
              0.097619,
              0.716797,
              0.254762,
              0.84375
            ]
          }
        }
      ]
    },
    "vs-pastel-striped-lace-hiphugger-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/vs-pastel-striped-lace-hiphugger-small/detail-1.webp",
          "full": "assets/products/gallery-details/vs-pastel-striped-lace-hiphugger-small/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/collage.jpg",
            "rect": [
              0.098039,
              0.683594,
              0.291939,
              0.857422
            ]
          }
        }
      ]
    },
    "vs-heather-gray-logo-waist-shortie": {
      "crops": [
        {
          "src": "assets/products/gallery-details/vs-heather-gray-logo-waist-shortie/detail-1.webp",
          "full": "assets/products/gallery-details/vs-heather-gray-logo-waist-shortie/detail-1.webp",
          "label": {
            "es": "Detalle de la pretina",
            "en": "Waistband detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/collage.jpg",
            "rect": [
              0.098039,
              0.683594,
              0.291939,
              0.857422
            ]
          }
        }
      ]
    },
    "pink-turquoise-leopard-lace-cheekster-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-turquoise-leopard-lace-cheekster-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-turquoise-leopard-lace-cheekster-small/detail-1.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/collage.jpg",
            "rect": [
              0.098039,
              0.683594,
              0.291939,
              0.857422
            ]
          }
        }
      ]
    },
    "pink-red-love-pink-cheeky-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/pink-red-love-pink-cheeky-small/detail-1.webp",
          "full": "assets/products/gallery-details/pink-red-love-pink-cheeky-small/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/collage.webp",
            "rect": [
              0.671875,
              0.736328,
              0.964844,
              0.826172
            ]
          }
        }
      ]
    },
    "vs-mint-lace-waist-hiphugger-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/vs-mint-lace-waist-hiphugger-small/detail-1.webp",
          "full": "assets/products/gallery-details/vs-mint-lace-waist-hiphugger-small/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/collage.webp",
            "rect": [
              0.660156,
              0.734375,
              0.960938,
              0.792969
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/vs-mint-lace-waist-hiphugger-small/detail-2.webp",
          "full": "assets/products/gallery-details/vs-mint-lace-waist-hiphugger-small/detail-2.webp",
          "label": {
            "es": "Detalle del encaje",
            "en": "Lace detail"
          },
          "crop": {
            "source": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/front.webp",
            "rect": [
              0.224609,
              0.244792,
              0.777344,
              0.424479
            ],
            "catalogView": true
          }
        }
      ]
    },
    "ambiance-turquoise-sleeveless-top-small": {
      "crops": [
        {
          "src": "assets/products/gallery-details/ambiance-turquoise-sleeveless-top-small/detail-1.webp",
          "full": "assets/products/gallery-details/ambiance-turquoise-sleeveless-top-small/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/collage.webp",
            "rect": [
              0.734375,
              0.65625,
              0.884766,
              0.871094
            ]
          }
        }
      ]
    },
    "aeropostale-turquoise-zip-hoodie-large": {
      "crops": [
        {
          "src": "assets/products/gallery-details/aeropostale-turquoise-zip-hoodie-large/detail-1.webp",
          "full": "assets/products/gallery-details/aeropostale-turquoise-zip-hoodie-large/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/collage.webp",
            "rect": [
              0.662109,
              0.603516,
              0.828125,
              0.800781
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/aeropostale-turquoise-zip-hoodie-large/detail-2.webp",
          "full": "assets/products/gallery-details/aeropostale-turquoise-zip-hoodie-large/detail-2.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/front.webp",
            "rect": [
              0.308594,
              0.275391,
              0.691406,
              0.5625
            ],
            "catalogView": true
          }
        }
      ]
    },
    "aeropostale-turquoise-star-graphic-tee-medium": {
      "crops": [
        {
          "src": "assets/products/gallery-details/aeropostale-turquoise-star-graphic-tee-medium/detail-1.webp",
          "full": "assets/products/gallery-details/aeropostale-turquoise-star-graphic-tee-medium/detail-1.webp",
          "label": {
            "es": "Etiqueta · recorte del collage",
            "en": "Label · collage crop"
          },
          "crop": {
            "source": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/collage.webp",
            "rect": [
              0.568359,
              0.603516,
              0.923828,
              0.800781
            ]
          }
        },
        {
          "src": "assets/products/gallery-details/aeropostale-turquoise-star-graphic-tee-medium/detail-2.webp",
          "full": "assets/products/gallery-details/aeropostale-turquoise-star-graphic-tee-medium/detail-2.webp",
          "label": {
            "es": "Detalle del estampado frontal",
            "en": "Front graphic detail"
          },
          "crop": {
            "source": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/front.webp",
            "rect": [
              0.306641,
              0.205078,
              0.691406,
              0.623047
            ],
            "catalogView": true
          }
        }
      ]
    }
  };
  // Source-specific frames keep label lettering and garment details in their original pixels.
  const studioFrames = {
    "assets/products/clothes/ann-petite-blue-tab-blouse/detail.webp": ["polygon", 138, 178, [[13, 98], [48, 60], [67, 71], [46, 123], [25, 145], [9, 121]]],
    "assets/products/clothes/jones-collection-fuchsia-draped-top/neckline-detail.webp": ["polygon", 215, 104, [[19, 13], [146, 13], [159, 24], [191, 25], [206, 97], [10, 97]]],
    "assets/products/clothes/nyco-knit-cuff-blouse/cuff-detail.webp": ["polygon", 95, 178, [[21, 37], [71, 37], [75, 113], [78, 154], [38, 165], [15, 156]]],
    "assets/products/gallery-details/jones-new-york-signature-black-white/detail-1.webp": ["polygon", 180, 178, [[23, 43], [163, 47], [165, 99], [115, 101], [107, 141], [76, 139], [79, 99], [22, 94]]],
    "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_label.jpeg": ["polygon", 133, 178, [[29, 85], [107, 91], [102, 145], [31, 138]]],
    "assets/products/clothes/bebe_leopard_side_zip_skirt_S_label.webp": ["polygon", 133, 178, [[23, 86], [117, 91], [115, 134], [23, 132]]],
    "assets/products/clothes/bebe_abstract_print_skirt_M_label.webp": ["polygon", 133, 178, [[48, 82], [85, 82], [85, 130], [48, 130]]],
    "assets/products/source-details/decree-bikini-original-label-upright.png": ["polygon", 178, 178, [[38, 80], [137, 67], [145, 106], [48, 122]]],
    "assets/products/source-details/old-navy-brown-bikini-original-label.png": ["polygon", 178, 178, [[80, 17], [139, 48], [129, 62], [119, 75], [70, 164], [17, 116], [73, 39]]],
    "assets/products/source-details/american-eagle-racerback-label.png": ["polygon", 178, 178, [[19, 48], [159, 47], [159, 98], [111, 99], [109, 133], [67, 131], [64, 102], [21, 94]]],
    "assets/products/source-details/southpole-original-chest-print.png": ["polygon", 215, 157, [[20, 35], [70, 12], [154, 11], [197, 38], [199, 117], [17, 114]]],
    "assets/products/gallery-details/bebe-red-slashed-back-top/detail-2.webp": ["polygon", 85, 133, [[8, 9], [78, 12], [76, 80], [56, 82], [53, 123], [18, 121], [18, 86], [4, 84]]],
    "assets/products/gallery-details/bebe-white-slashed-back-top/detail-2.webp": ["polygon", 96, 133, [[14, 11], [82, 5], [85, 73], [68, 77], [69, 120], [34, 124], [31, 80], [12, 83]]],
    "assets/products/gallery-details/bebe-white-studded-cutout-top/detail-2.webp": ["polygon", 98, 133, [[10, 17], [80, 12], [82, 79], [62, 80], [62, 121], [29, 120], [27, 81], [12, 81]]],
    "assets/products/gallery-details/bebe-black-studded-cutout-top/detail-2.webp": ["polygon", 98, 133, [[10, 16], [79, 11], [80, 77], [65, 80], [68, 111], [31, 117], [29, 81], [14, 82]]],
    "assets/products/gallery-details/papaya-peplum-top/detail-1.webp": ["polygon", 215, 92, [[8, 12], [65, 33], [119, 48], [201, 29], [201, 58], [120, 78], [61, 64], [8, 38]]],
    "assets/products/gallery-details/xoxo-animal-print-top/detail-1.webp": ["polygon", 175, 153, [[7, 25], [158, 37], [156, 71], [94, 70], [84, 129], [53, 125], [53, 70], [8, 64]]],
    "assets/products/gallery-details/kirkland-gingham-dress-shirt/detail-2.webp": ["polygon", 167, 133, [[9, 11], [144, 12], [152, 120], [10, 119]]],
    "assets/products/gallery-details/van-heusen-windowpane-dress-shirt/detail-2.webp": ["polygon", 120, 133, [[26, 28], [107, 28], [107, 61], [82, 61], [77, 110], [68, 110], [50, 65], [40, 61]]],
    "assets/products/beauty/lancome-makeup-set/original.webp": ["polygon", 192, 178, [[16, 19], [82, 16], [143, 17], [179, 21], [177, 33], [169, 48], [155, 61], [141, 64], [156, 69], [162, 99], [162, 147], [160, 150], [97, 156], [37, 149], [34, 141], [35, 107], [42, 69], [54, 64], [43, 60], [28, 46], [18, 30]]],
    "assets/products/beauty/lancome-juicy-tubes/bolole-label.webp": ["polygon", 69, 178, [[11, 23], [61, 24], [55, 166], [15, 166]]],
    "assets/products/beauty/lancome-juicy-tubes/hallucination-label.webp": ["polygon", 71, 178, [[10, 25], [61, 25], [56, 168], [15, 168]]],
    "assets/products/beauty/lancome-color-design/debut-label.webp": ["ellipse", 178, 178, [[19, 26], [155, 160]]],
    "assets/products/beauty/lancome-color-design/sugared-maple-label.webp": ["ellipse", 178, 178, [[21, 22], [153, 155]]],
    "assets/products/beauty/lancome-color-design/visionary-label.webp": ["ellipse", 178, 178, [[23, 25], [154, 154]]],
    "assets/products/kids/carters-whale-2way-zip-sleeper-9m/zip-detail.webp": ["polygon", 142, 178, [[28, 31], [111, 31], [111, 149], [28, 149]]],
    "assets/products/kids/carters-whale-2way-zip-sleeper-9m/label.webp": ["polygon", 142, 178, [[17, 65], [75, 67], [80, 75], [68, 108], [17, 109]]],
    "assets/products/kids/gerber-white-onesie-3-6m/label.webp": ["polygon", 142, 178, [[29, 63], [65, 63], [76, 81], [68, 100], [27, 99]]],
    "assets/products/accessories/aeropostale-canvas-totes/verde-detail.webp": ["polygon", 141, 178, [[39, 87], [93, 82], [103, 122], [43, 134]]],
    "assets/products/accessories/aeropostale-canvas-totes/amarillo-detail.webp": ["polygon", 141, 178, [[43, 75], [99, 76], [96, 106], [43, 106]]],
    "assets/products/accessories/aeropostale-canvas-totes/gris-detail.webp": ["polygon", 141, 178, [[31, 84], [95, 87], [92, 115], [31, 115]]],
    "assets/products/accessories/aero-athletic/label.webp": ["polygon", 160, 178, [[32, 78], [101, 73], [105, 111], [33, 122]]],
    "assets/products/accessories/pink-beach/detail.webp": ["polygon", 160, 178, [[51, 56], [110, 56], [110, 120], [51, 120]]],
    "assets/products/clothes/underwear-new-small/vs-navy-small/label.webp": ["polygon", 215, 161, [[36, 39], [76, 37], [112, 60], [112, 90], [79, 97], [34, 80]]],
    "assets/products/clothes/underwear-new-small/vs-purple-lace-small/label.webp": ["polygon", 215, 161, [[95, 45], [111, 46], [101, 102], [83, 99]]],
    "assets/products/clothes/underwear-new-small/pink-selfie-love-small/label.webp": ["polygon", 215, 161, [[14, 59], [197, 53], [198, 115], [14, 116]]],
    "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/reference-label.webp": ["polygon", 215, 161, [[12, 31], [124, 30], [123, 96], [12, 96]]],
    "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/reference-label.webp": ["polygon", 215, 161, [[71, 37], [85, 40], [57, 109], [38, 101], [67, 37], [73, 39], [72, 30], [94, 29], [103, 112], [82, 117]]],
    "assets/products/gallery-details/vs-mauve-floral-lace-small/detail-1.webp": ["polygon", 160, 125, [[6, 34], [150, 36], [150, 102], [6, 102]]],
    "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/reference-label.webp": ["polygon", 215, 161, [[55, 36], [154, 32], [196, 44], [202, 89], [56, 89]]],
    "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/reference-label.webp": ["polygon", 133, 178, [[29, 29], [94, 29], [107, 122], [27, 125]]],
    "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/reference-label.webp": ["polygon", 133, 178, [[41, 77], [89, 78], [88, 117], [40, 116]]],
    "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/reference-label.webp": ["polygon", 133, 178, [[17, 83], [75, 68], [75, 118], [17, 125]]],
    "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/reference-label.webp": ["polygon", 133, 178, [[9, 90], [119, 90], [119, 150], [9, 150]]],
    "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/reference-label.webp": ["polygon", 133, 178, [[37, 7], [63, 7], [53, 122], [23, 122]]],
  };
  function frameDetail(product, image) {
    const frame = studioFrames[image.src];
    if (!frame) return image;
    const filename = image.src.split('/').pop().replace(/\.[^.]+$/, '.webp');
    const src = `assets/products/studio-details/${product.id}/${filename}`;
    return {...image, src, full: src, frameSource: image.src, frame};
  }

  // Display approved studio versions everywhere the gallery supplies a customer photo.
  const studioDisplayPhotos = new Map([
    ["assets/products/accessories/vs_pink_cardholder_front.webp", "assets/products/studio-display/accessories/vs_pink_cardholder_front.webp"],
    ["assets/products/accessories/vs_pink_cardholder_back.webp", "assets/products/studio-display/accessories/vs_pink_cardholder_back.webp"],
    ["assets/products/gallery-details/victorias-secret-new-york-heart-cardholder/detail-1.webp", "assets/products/studio-display/gallery-details/victorias-secret-new-york-heart-cardholder/detail-1.webp"],
    ["assets/products/gallery-details/ann-taylor-plum-top/detail-1.webp", "assets/products/studio-display/gallery-details/ann-taylor-plum-top/detail-1.webp"],
    ["assets/products/gallery-details/victorias-secret-white-lace-underwear/detail-1.webp", "assets/products/studio-display/gallery-details/victorias-secret-white-lace-underwear/detail-1.webp"],
    ["assets/products/gallery-details/victorias-secret-heart-print-underwear/detail-1.webp", "assets/products/studio-display/gallery-details/victorias-secret-heart-print-underwear/detail-1.webp"],
    ["assets/products/gallery-details/pink-do-you-girl-rose-small/detail-1.webp", "assets/products/studio-display/gallery-details/pink-do-you-girl-rose-small/detail-1.webp"],
    ["assets/products/clothes/bebe_leopard_side_zip_skirt_S_view1.webp", "assets/products/studio-display/clothes/bebe_leopard_side_zip_skirt_S_view1.webp"],
    ["assets/products/clothes/bebe_leopard_side_zip_skirt_S_view2.webp", "assets/products/studio-display/clothes/bebe_leopard_side_zip_skirt_S_view2.webp"],
    ["assets/products/clothes/bebe_abstract_print_skirt_M_view1.webp", "assets/products/studio-display/clothes/bebe_abstract_print_skirt_M_view1.webp"],
    ["assets/products/clothes/bebe_abstract_print_skirt_M_view2.webp", "assets/products/studio-display/clothes/bebe_abstract_print_skirt_M_view2.webp"],
    ["assets/products/accessories/pink-beach/back.webp", "assets/products/studio-display/accessories/pink-beach/back.webp"],
    ["assets/products/clothes/ann-petite-blue-tab-blouse/collage.webp", "assets/products/studio-display/clothes/ann-petite-blue-tab-blouse/collage.webp"],
    ["assets/products/clothes/jones-collection-fuchsia-draped-top/collage.webp", "assets/products/studio-display/clothes/jones-collection-fuchsia-draped-top/collage.webp"],
    ["assets/products/clothes/nyco-knit-cuff-blouse/collage.webp", "assets/products/studio-display/clothes/nyco-knit-cuff-blouse/collage.webp"],
    ["assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_collage.webp", "assets/products/studio-display/clothes/bcx_black_pinstripe_flared_trousers_3_collage.webp"],
    ["assets/products/clothes/decree_floral_bikini_red_brown_S_collage.webp", "assets/products/studio-display/clothes/decree_floral_bikini_red_brown_S_collage.webp"],
    ["assets/products/clothes/old_navy_string_bikini_brown_XS_collage.webp", "assets/products/studio-display/clothes/old_navy_string_bikini_brown_XS_collage.webp"],
    ["assets/products/clothes/american_eagle_striped_racerback_coral_gray_S_collage.webp", "assets/products/studio-display/clothes/american_eagle_striped_racerback_coral_gray_S_collage.webp"],
    ["assets/products/clothes/southpole_lace_up_top_red_L_collage.webp", "assets/products/studio-display/clothes/southpole_lace_up_top_red_L_collage.webp"],
    ["assets/products/beauty/lancome-makeup-set/collage.webp", "assets/products/studio-display/beauty/lancome-makeup-set/collage.webp"],
    ["assets/products/beauty/lancome-juicy-tubes/collage.webp", "assets/products/studio-display/beauty/lancome-juicy-tubes/collage.webp"],
    ["assets/products/beauty/lancome-color-design/trio.webp", "assets/products/studio-display/beauty/lancome-color-design/trio.webp"],
    ["assets/products/kids/carters-whale-2way-zip-sleeper-9m/collage.webp", "assets/products/studio-display/kids/carters-whale-2way-zip-sleeper-9m/collage.webp"],
    ["assets/products/clothes/ann-taylor-plum-top/collage.webp", "assets/products/studio-display/clothes/ann-taylor-plum-top/collage.webp"],
    ["assets/products/accessories/vs_pink_cardholder_collage.webp", "assets/products/studio-display/accessories/vs_pink_cardholder_collage.webp"],
    ["assets/products/clothes/victorias_secret_heart_print_underwear_blush_M_collage.webp", "assets/products/studio-display/clothes/victorias_secret_heart_print_underwear_blush_M_collage.webp"],
    ["assets/products/clothes/jones-new-york-signature-black-white/collage.webp", "assets/products/studio-display/clothes/jones-new-york-signature-black-white/collage.webp"],
    ["assets/products/clothes/2b_bebe_slashed_back_top_red_L_collage.webp", "assets/products/studio-display/clothes/2b_bebe_slashed_back_top_red_L_collage.webp"],
    ["assets/products/clothes/2b_bebe_slashed_back_top_white_L_collage.webp", "assets/products/studio-display/clothes/2b_bebe_slashed_back_top_white_L_collage.webp"],
    ["assets/products/clothes/2b_bebe_studded_cutout_top_white_S_collage.webp", "assets/products/studio-display/clothes/2b_bebe_studded_cutout_top_white_S_collage.webp"],
    ["assets/products/clothes/2b_bebe_studded_cutout_top_black_M_collage.webp", "assets/products/studio-display/clothes/2b_bebe_studded_cutout_top_black_M_collage.webp"],
    ["assets/products/clothes/papaya_peplum_top_coral_red_S_collage.webp", "assets/products/studio-display/clothes/papaya_peplum_top_coral_red_S_collage.webp"],
    ["assets/products/clothes/xoxo_animal_print_top_red_black_M_collage.webp", "assets/products/studio-display/clothes/xoxo_animal_print_top_red_black_M_collage.webp"],
    ["assets/products/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.webp", "assets/products/studio-display/clothes/kirkland_signature_gingham_shirt_navy_white_16_5_34_collage.webp"],
    ["assets/products/clothes/van_heusen_windowpane_shirt_blue_M_collage.webp", "assets/products/studio-display/clothes/van_heusen_windowpane_shirt_blue_M_collage.webp"],
    ["assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/collage.webp", "assets/products/studio-display/underwear-dec03-batch2/vs-mauve-floral-lace-small/collage.webp"],
    ["assets/products/clothes/victorias_secret_lace_trim_underwear_white_M_collage.webp", "assets/products/studio-display/clothes/victorias_secret_lace_trim_underwear_white_M_collage.webp"],
    ["assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/collage.svg", "assets/products/studio-display/underwear-dec04-new/pink-do-you-girl-rose-small/collage.svg"],
  ]);
  function studioDisplayImage(image) {
    const src = studioDisplayPhotos.get(image.src.split('?')[0]);
    const full = studioDisplayPhotos.get(image.full.split('?')[0]);
    if (!src && !full) return image;
    const {crop, frame, frameSource, ...view} = image;
    return {...view, src: src || image.src, full: full || image.full};
  }

  function withRetailGallery(product) {
    const original = product.images;
    const baseCount = product.galleryViewCount ?? original.length;
    const key = image => image.src.split('?')[0];
    const isCollage = image => /(?:collage|\/trio\.webp)/i.test(key(image));
    const detail = image => /(?:label|detalle|detail|close.up|original cuff|original black label|original size label|zipper|etiqueta)/i.test(key(image) + ' ' + (image.label?.en || '')) && !isCollage(image);
    const required = new Set([product.primaryImageIndex, ...(product.variants || []).map(v => v.imageIndex)].filter(Number.isInteger));
    let visible = original.slice(0, baseCount).filter((image,i) => product.showCollageInGallery || !isCollage(image) || required.has(i));
    if (!visible.length) visible = original.slice(0,1);
    const extras = galleryDetailSources[product.id] || {};
    const add = image => {if (!visible.some(v => key(v) === key(image))) visible.push(image);};
    // Actual detail/label photos already linked from the product take precedence.
    for (const image of original.slice(baseCount).filter(detail)) add(image);
    for (const image of extras.extra || []) add(image);
    let count = visible.filter(detail).length;
    for (const image of extras.crops || []) {
      if (count >= 2) break;
      add(image); count++;
    }
    const evidence = original.filter(image => !visible.some(v => key(v) === key(image)));
    const galleryIndexFor = index => Math.max(0,visible.findIndex(image => key(image) === key(original[index] || original[product.primaryImageIndex] || original[0])));
    const primary = galleryIndexFor(product.primaryImageIndex);
    return {...product, images: original.map(studioDisplayImage), galleryImages: visible.map(image => studioDisplayImage(frameDetail(product, image))), galleryEvidence: evidence.map(studioDisplayImage), galleryPrimaryIndex: primary,
      galleryVariantIndices: Object.fromEntries((product.variants || []).map(v => [v.id, galleryIndexFor(v.imageIndex ?? product.primaryImageIndex)]))};
  }

  window.BOW_CATALOG = [
    {
      "id": "ann-navy-pleated-v",
      galleryViewCount: 4,
      "department": "women",
      "category": "tops",
      "brand": "Ann Taylor",
      "name": {
        "es": "Blusa azul con escote en V plisado",
        "en": "Navy Pleated V-Neck Shell"
      },
      "price": 55,
      "size": "M",
      "color": {
        "es": "Azul marino",
        "en": "Navy"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Blusa sin mangas de acabado satinado. Los pliegues diagonales se cruzan en el centro del escote en V. Espalda lisa.",
        "en": "Sleeveless shell with a satin sheen, overlapping pleats at the V-neck and a plain back."
      },
      priceUnit: noUnit, photoNote: mensPhotoNote,
      images: garmentGallery('ann-navy-pleated-v', false).concat(productImages('clothes/ann-navy-pleated-v', [['detail.webp', 'Pliegues cruzados · foto original', 'Original detail photograph']]))
    },
    {
      "id": "ann-petite-blue-tab-blouse",
      galleryViewCount: 4,
      "department": "women",
      "category": "tops",
      "brand": "Ann Taylor",
      "name": {
        "es": "Blusa petite azul con mangas recogidas",
        "en": "Petite Blue Roll-Tab Blouse"
      },
      "price": 55,
      "size": "XSP",
      "color": {
        "es": "Azul y crema",
        "en": "Blue and cream"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Blusa petite con estampado gráfico azul y crema, escote con abertura y mangas recogidas con presillas y botones. Un pliegue central cae desde el canesú de la espalda.",
        "en": "Blue and cream graphic-print petite blouse with a split neckline, button-tab sleeves and a center pleat below the back yoke."
      },
      priceUnit: noUnit, photoNote: mensPhotoNote,
      images: garmentGallery('ann-petite-blue-tab-blouse', false).concat(productImages('clothes/ann-petite-blue-tab-blouse', [['detail.webp', 'Presilla con botón · foto original', 'Original detail photograph']]))
    },
    {
      "id": "ann-plum-gold-brushstroke",
      galleryViewCount: 4,
      "department": "women",
      "category": "tops",
      "brand": "Ann Taylor",
      "name": {
        "es": "Top de pinceladas ciruela y mostaza",
        "en": "Plum and Mustard Brushstroke Top"
      },
      "price": 55,
      "size": "M",
      "color": {
        "es": "Marfil, ciruela y mostaza",
        "en": "Ivory, plum and mustard"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Top sin mangas con pinceladas verticales en ciruela, mostaza y carbón. Los pliegues nacen en el escote redondo y la espalda es de color marfil liso.",
        "en": "Sleeveless scoop-neck top with soft front pleats, vertical plum, mustard and charcoal brushstrokes, and a plain ivory back."
      },
      priceUnit: noUnit, photoNote: mensPhotoNote,
      images: garmentGallery('ann-plum-gold-brushstroke', false).concat(productImages('clothes/ann-plum-gold-brushstroke', [['detail.webp', 'Estampado original · foto original', 'Original detail photograph']]))
    },

    {
      "id": "jones-collection-fuchsia-draped-top",
      galleryViewCount: 4,
      "department": "women",
      "category": "tops",
      "brand": "Jones New York Collection",
      "name": {
        "es": "Top fucsia con escote drapeado",
        "en": "Fuchsia Draped-Neck Top"
      },
      "price": 45,
      "size": "L",
      "color": {
        "es": "Fucsia",
        "en": "Fuchsia"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Una banda ancha de la misma tela cae en pliegues entre los hombros sobre el escote delantero. Manga corta y espalda lisa.",
        "en": "A wide band of matching fuchsia fabric falls in loose folds between the shoulders across the front neckline. Short sleeves and a plain back."
      },
      priceUnit: noUnit, photoNote: mensPhotoNote,
      images: garmentGallery('jones-collection-fuchsia-draped-top', false).concat(productImages('clothes/jones-collection-fuchsia-draped-top', [['neckline-detail.webp', 'Drapeado del escote · foto original', 'Original detail photograph']]))
    },
    {
      "id": "jones-collection-black-sequin-top",
      galleryViewCount: 4,
      "department": "women",
      "category": "tops",
      "brand": "Jones New York Collection",
      "name": {
        "es": "Top negro de lentejuelas",
        "en": "Black Sequin Tank Top"
      },
      "price": 45,
      "size": "M",
      "color": {
        "es": "Negro",
        "en": "Black"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Top sin mangas con lentejuelas cuadradas en el delantero, espalda lisa de punto y una capa fina que asoma bajo el dobladillo.",
        "en": "Sleeveless top with square sequins across the front, a plain knit back and a fine black layer extending below the hem."
      },
      priceUnit: noUnit, photoNote: mensPhotoNote,
      images: garmentGallery('jones-collection-black-sequin-top', false).concat(productImages('clothes/jones-collection-black-sequin-top', [['sequin-detail.webp', 'Lentejuelas cuadradas · foto original', 'Original detail photograph']]))
    },

    {
      id: 'nyco-knit-cuff-blouse',
      galleryViewCount: 4,
      department: 'women', category: 'tops', brand: 'New York & Company',
      name: {es: 'Blusa blanca con puños de punto cruzado', en: 'White Blouse with Crisscross Knit Cuffs'},
      price: 35, priceUnit: noUnit, size: 'M',
      color: {es: 'Blanco y negro', en: 'White and black'}, quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Blusa 7th Avenue Design Studio con escote en V y espalda lisa. Los puños negros llevan un panel lateral con tiras de punto cruzadas. La etiqueta indica talla M y confección en Vietnam. Conserva la etiqueta de cartón.',
        en: '7th Avenue Design Studio blouse with a V-neck and plain back. Black knit strips cross over a panel at the outer edge of each cuff. The sewn label reads M, made in Vietnam. The paper hangtag is attached.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('nyco-knit-cuff-blouse', false).concat(productImages('clothes/nyco-knit-cuff-blouse', [
        ['cuff-detail.webp', 'Foto original del puño', 'Original cuff photograph']
      ]))
    },
    {
      id: 'ann-taylor-abstract-top',
      department: 'women',
      category: 'tops',
      brand: 'Ann Taylor',
      name: {es: 'Blusa sin mangas con frente estampado', en: 'Abstract-Print Sleeveless Top'},
      price: annTaylorAskingPrice,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Negro, azul grisáceo y crema', en: 'Black, blue-gray and cream'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'El estampado abstracto cubre el frente de esta blusa sin mangas. Tiene escote ancho, costuras curvas y espalda lisa de color crema. Conserva la etiqueta de cartón de Ann Taylor. La etiqueta interior indica talla M y confección en Indonesia.',
        en: 'An abstract print covers the front of this sleeveless top. It has a wide neckline, curved seams and a solid cream back. The Ann Taylor paper hangtag is attached. The inside label reads M, made in Indonesia.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('ann-taylor-abstract-top', false)
    },
    {
      id: 'jones-new-york-signature-black-white',
      department: 'women',
      category: 'tops',
      brand: 'Jones New York Signature',
      name: {es: 'Blusa sin mangas con escote en V calado', en: 'Sleeveless Top with Openwork V-Neck'},
      price: 45,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Negro y blanco', en: 'Black and white'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Estampado gráfico en blanco y negro por ambos lados. El escote en V lleva un panel calado negro en el frente. Un cordón anuda la cintura. Conserva la etiqueta de cartón de Jones New York Signature. La etiqueta interior indica talla M y confección en China.',
        en: 'A black-and-white graphic print continues across the front and back. The V-neck has a black openwork front panel, and a drawstring ties at the waist. The Jones New York Signature paper hangtag is attached. The sewn label reads M, made in China.'
      },
      photoNote: {
        es: 'Las fotos originales muestran la prenda hasta un poco por debajo de la cintura. El bajo y el largo total quedan fuera del encuadre. Las imágenes sobre maniquí invisible recrean la parte visible. El perfil y el ajuste son ilustrativos.',
        en: 'The original photos show the garment to just below the waist. The hem and full length are outside the frame. The ghost-mannequin views show the photographed portion. The side profile and fit are illustrative.'
      },
      images: garmentGallery('jones-new-york-signature-black-white', false)
    },
    {
      id: 'st-johns-bay-striped-sweater',
      department: 'women',
      category: 'sweaters',
      brand: 'St. John’s Bay',
      name: {es: 'Suéter de rayas con cuello en V', en: 'Striped Ribbed V-Neck Sweater'},
      price: 35,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Gris, negro y crema', en: 'Gray, black and cream'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Suéter de manga larga y punto acanalado. Las rayas horizontales de distintos anchos recorren el cuerpo y las mangas. Tiene escote en V al frente y cuello alto redondeado en la espalda. La etiqueta St. John’s Bay Classic Sweater indica talla M y confección en China.',
        en: 'Long-sleeve ribbed sweater with horizontal stripes of varying widths across the body and sleeves. It has a V-neck front and a higher rounded back neckline. The St. John’s Bay Classic Sweater label reads M, made in China.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('st-johns-bay-striped-sweater', false)
    },
    {
      id: 'c9-purple-waist-pants',
      department: 'women',
      category: 'trousers',
      brand: 'C9 by Champion',
      name: {es: 'Pantalón deportivo negro con pretina violeta', en: 'Black Athletic Pants with Purple Waistband'},
      price: 30,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Negro y violeta jaspeado', en: 'Black and heather purple'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Pantalón deportivo negro con pretina ancha de color violeta jaspeado. La pretina forma una V suave al frente. Las costuras recorren la pierna y el bajo es ligeramente más ancho. La etiqueta indica talla M y confección en Jordania.',
        en: 'Black athletic pants with a wide heather-purple waistband that dips into a shallow V in front. Seams run down the legs to slightly flared hems. The label reads M, made in Jordan.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('c9-purple-waist-pants', false)
    },
    {
      id: 'levis-demi-curve-jeans',
      department: 'women',
      category: 'trousers',
      brand: 'Levi’s',
      name: {es: 'Jean recto Demi Curve de tiro clásico', en: 'Demi Curve Classic Rise Straight Jeans'},
      price: 60,
      priceUnit: noUnit,
      size: '8/29',
      color: {es: 'Azul claro lavado', en: 'Light blue wash'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Jean de mezclilla azul clara con zonas desgastadas en el lavado, trabillas y botón en la cintura. Los bolsillos traseros llevan el pespunte en arco de Levi’s. La etiqueta interior indica Demi Curve, Classic Rise, Straight y talla 8/29. Conserva la etiqueta de cartón.',
        en: 'Light-wash blue jeans with faded areas, belt loops and a button waist. The back pockets have Levi’s arcuate stitching. The inside label reads Demi Curve, Classic Rise, Straight, size 8/29. The paper hangtag is attached.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('levis-demi-curve-jeans', false)
    },
    {
      id: 'ann-taylor-plum-top',
      department: 'women',
      category: 'tops',
      brand: 'Ann Taylor',
      name: {es: 'Blusa ciruela sin mangas', en: 'Plum Sleeveless Top'},
      price: annTaylorAskingPrice,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Ciruela', en: 'Plum'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Blusa sin mangas de color ciruela con escote ancho, hombros amplios y paneles delineados por costuras en el frente. La espalda es lisa. La etiqueta indica talla M y confección en Indonesia. Conserva la etiqueta de cartón de Ann Taylor.',
        en: 'Plum sleeveless top with a wide neckline, broad shoulder straps and seamed front panels. The back is plain. The label reads M, made in Indonesia. The Ann Taylor paper hangtag is attached.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('ann-taylor-plum-top', false)
    },
    {
      id: 'winter-knit-socks',
      department: 'women',
      category: 'socks',
      brand: '',
      name: {es: 'Medias de punto para días fríos', en: 'Knit Socks for Cool Days'},
      price: 5,
      priceUnit: {es: 'por par', en: 'per pair'},
      size: '6–12',
      color: noColor,
      variantKind: 'style',
      variants: [
        {id: 'charcoal-stripes', name: {es: 'Gris carbón a rayas', en: 'Charcoal stripe'}, quantity: 1, imageIndex: 1},
        {id: 'mauve-heather', name: {es: 'Malva jaspeado', en: 'Heathered mauve'}, quantity: 1, imageIndex: 2}
      ],
      stock: {es: '1 par de cada diseño', en: '1 pair of each design'},
      description: {
        es: 'Dos diseños de medias de punto con puño acanalado. El par gris carbón lleva rayas fucsias, rosadas y azul grisáceo. El par malva combina tonos de rosa y gris en un tejido jaspeado. Ambos diseños son para tallas de calzado de la 6 a la 12.',
        en: 'Two knit sock designs with ribbed cuffs. The charcoal pair has fuchsia, pink and slate-blue stripes. The mauve pair has a heathered pink-and-gray knit. Both styles fit shoe sizes 6–12.'
      },
      photoNote: {
        es: 'Las imágenes muestran una media de cada par de perfil sobre un maniquí invisible. Se crearon con IA a partir de las fotos originales. La forma y el calce son ilustrativos. Los acercamientos del tejido provienen de las fotos originales.',
        en: 'One sock from each pair is shown in profile on an invisible foot and lower leg. These AI-assisted views are based on the original photos. Shape and fit are illustrative. The knit close-ups come from the original photos.'
      },
      images: productImages('clothes/winter-knit-socks', [
        ['collage.webp', 'Ambos diseños', 'Both designs'],
        ['charcoal-stripes.webp', 'Gris carbón a rayas', 'Charcoal stripe'],
        ['mauve-heather.webp', 'Malva jaspeado', 'Heathered mauve']
      ], '20261203-sock-ghost-1')
    },
    {
      id: 'princess-graphic-tee',
      galleryViewCount: 4,
      department: 'women',
      category: 'tshirts',
      brand: '',
      name: {es: 'Camiseta naranja «Princess»', en: 'Orange “Princess” Graphic Tee'},
      price: 12,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Naranja', en: 'Orange'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Camiseta de manga corta y cuello redondo. El estampado «Princess» combina camuflaje, contorno dorado y un corazón sobre la i. Debajo se lee «Gander Mountain». La espalda es lisa. La etiqueta indica talla M, 100 % algodón y confección en Guatemala.',
        en: 'Short-sleeve crewneck tee with a plain back. Camouflage lettering spells “Princess” in a gold outline, with a heart over the i and “Gander Mountain” in script below. The label reads Medium, 100% cotton, made in Guatemala.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('princess-tee')
    },
    {
      id: 'circo-red-skirt',
      galleryViewCount: 4,
      department: 'kids',
      category: 'skirts',
      brand: 'Circo',
      name: {es: 'Falda roja con cinta en el bajo', en: 'Red Ribbon-Trim Skirt'},
      price: 15,
      priceUnit: noUnit,
      size: 'L',
      color: {es: 'Rojo', en: 'Red'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Falda Circo con cintas en la cintura delantera, pretina fruncida atrás y una cinta roja cerca del bajo. La etiqueta indica talla L, 80 % algodón y 20 % poliéster. Hecha en Turquía.',
        en: 'Circo skirt with front waist ties, a gathered back waistband and narrow red ribbon trim near the hem. The label reads size L, 80% cotton and 20% polyester, made in Turkey.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('circo-red-skirt')
    },
    {
      id: 'pink-sheet-masks',
      department: 'beauty',
      category: 'skincare',
      brand: 'Victoria’s Secret PINK',
      name: {es: 'Mascarillas faciales PINK', en: 'PINK Sheet Masks'},
      price: 5,
      priceUnit: {es: 'por mascarilla', en: 'per mask'},
      size: '',
      color: noColor,
      quantity: 1,
      stock: {es: '1 disponible · diseño por confirmar', en: '1 available · design to confirm'},
      description: {
        es: 'Queda una sola mascarilla facial PINK. Confirma por WhatsApp si el sobre disponible es Unicorn Glow Rainbow Sheet Mask (27 g) o Rose Water Biocellulose Mask (12 g).',
        en: 'Only one PINK sheet mask remains. Confirm via WhatsApp whether the available packet is Unicorn Glow Rainbow Sheet Mask (27 g) or Rose Water Biocellulose Mask (12 g).'
      },
      photoNote: {
        es: 'Las fotos muestran ambos diseños originales como referencia; solo queda un sobre en total.',
        en: 'Both original designs are pictured for reference; only one packet remains in total.'
      },
      images: productImages('beauty/pink-sheet-masks', [
        ['collage.webp?v=' + collageVersion, 'Ambas mascarillas', 'Both masks'],
        ['unicorn-glow.webp', 'Unicorn Glow · 27 g', 'Unicorn Glow · 27 g'],
        ['rose-water.webp', 'Rose Water Biocellulose · 12 g', 'Rose Water Biocellulose · 12 g']
      ])
    },
    {
      id: 'maidenform-lace-bra',
      galleryViewCount: 4,
      department: 'women',
      category: 'bras',
      brand: 'Maidenform',
      name: {es: 'Brasier negro con encaje y broche delantero', en: 'Black Front-Clasp Bra with Lace Trim'},
      price: 30,
      priceUnit: noUnit,
      size: '38C / 85C',
      color: {es: 'Negro con encaje beige', en: 'Black with beige lace'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Brasier Maidenform de copas lisas, con encaje festoneado beige, broche delantero y tirantes ajustables. La banda posterior es continua. La etiqueta interior indica talla 38C / 85C y modelo 7199.',
        en: 'Maidenform bra with smooth cups, scalloped beige lace, a front clasp, adjustable straps and a continuous back band. The printed inner label shows size 38C / 85C and style 7199.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('maidenform-lace-bra')
    },
    {
      id: 'jenni-check-lounge-pants',
      department: 'women',
      category: 'trousers',
      brand: 'Jenni by Jennifer Moore',
      name: {es: 'Pantalón de pijama a cuadros con cordón', en: 'Buffalo-Check Drawstring Lounge Pants'},
      price: 22,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Negro, gris y blanco', en: 'Black, gray and white'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Pantalón de pijama de pierna recta, con cuadros grandes en negro, gris y blanco, pretina negra y cordón claro en el frente. La etiqueta indica talla M, 100 % poliéster y confección en Camboya.',
        en: 'Straight-leg lounge pants with a large black, gray and white check, a black waistband and a light drawstring at the front. The sewn label reads size M, 100% polyester, made in Cambodia.'
      },
      photoNote: mensPhotoNote,
      images: garmentGallery('jenni-check-lounge', false)
    },
    {
      "id": "bcx-black-pinstripe-flared-trousers-size-3",
      "department": "women",
      "category": "trousers",
      "brand": "BCX",
      "name": {
        "es": "Pantalón negro de vestir con pierna acampanada",
        "en": "Black Pinstripe Flared Dress Trousers"
      },
      "price": 45,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "size": "3",
      "color": {
        "es": "Negro · rayas verticales sutiles",
        "en": "Black · subtle vertical pinstripes"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Pantalón de vestir BCX negro con rayas verticales muy sutiles y pierna acampanada. Tiene una pretina ancha con solapa superpuesta y un cierre de tres ganchos metálicos con cremallera oculta en la parte delantera, según las fotos originales. Hay dos detalles de botón en la parte posterior. Talla 3 confirmada en la etiqueta original. El ajuste, la cintura y el largo interior no se han medido; consulta antes de comprar. Precio indicado en dólares estadounidenses.",
        "en": "BCX black dress trousers with very subtle vertical pinstripes and flared legs. Features a wide waistband with an overlapping front tab secured by three metal hooks and a concealed zipper fly, as confirmed by the original close-up photos. Two button details are visible at the back. Size 3 confirmed by the original label. Fit, waist, and inseam have not been measured; please inquire before purchasing. Price in US dollars."
      },
      "photoNote": {
        "es": "Las vistas de frente, espalda y perfil se editaron con IA a partir de fotos de este pantalón. El ajuste y la caída son ilustrativos. En la columna derecha se ven la etiqueta original BCX de talla 3 y una foto de los tres ganchos y la cremallera oculta.",
        "en": "The front, back and side views were edited with AI from photos of these trousers. The fit and drape are illustrative. The right-hand column shows the original BCX size 3 label and a photo of the three hooks and concealed zipper."
      },
      "confirmShelfLife": false,
      "images": [
        {
          "src": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_collage.webp?v=20261203-es-collages-1",
          "full": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_collage.webp?v=20261203-es-collages-1",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_front.webp?v=20261203-ghost-mannequin-1",
          "full": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_front.webp?v=20261203-ghost-mannequin-1",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_back.webp?v=20261203-ghost-mannequin-1",
          "full": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_back.webp?v=20261203-ghost-mannequin-1",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_side.webp?v=20261203-ghost-mannequin-1",
          "full": "assets/products/clothes/bcx_black_pinstripe_flared_trousers_3_side.webp?v=20261203-ghost-mannequin-1",
          "label": {
            "es": "Lado ilustrativo",
            "en": "Illustrative side view"
          }
        }
      ]
    },
    {
      "id": "bebe-leopard-side-zip-skirt",
      galleryViewCount: 4,
      "department": "women",
      "category": "skirts",
      "brand": "2b bebe",
      "name": {
        "es": "Falda de leopardo con cierre lateral",
        "en": "Leopard-Print Skirt with Side Zipper"
      },
      "price": 40,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "size": "S",
      "color": {
        "es": "Café, gris y negro · leopardo",
        "en": "Brown, gray and black · leopard print"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Falda 2b bebe con estampado de leopardo en café, gris y negro. La cremallera se encuentra en la costura lateral. Talla S según la etiqueta original. Precio negociable.",
        "en": "2b bebe leopard-print skirt in brown, gray and black, with a zipper in the side seam. The original label shows size S. Price negotiable."
      },
      "photoNote": skirtPhotoNote,
      "confirmShelfLife": false,
      "images": skirtImages('bebe_leopard_side_zip_skirt_S', [
        ['view1', 'Foto original de la falda', 'Original skirt photo'],
        ['view2', 'Otra foto original', 'Alternate original photo'],
        ['label', 'Etiqueta y cierre lateral', 'Label and side zipper']
      ])
    },
    {
      "id": "bebe-abstract-print-skirt-m",
      galleryViewCount: 4,
      "department": "women",
      "category": "skirts",
      "brand": "2b bebe",
      "name": {
        "es": "Falda de estampado gráfico multicolor",
        "en": "Multicolor Graphic-Print Skirt"
      },
      "price": 40,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "size": "M",
      "color": {
        "es": "Coral, amarillo, negro y crema",
        "en": "Coral, yellow, black and cream"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "description": {
        "es": "Falda 2b bebe con estampado gráfico floral en coral, amarillo, negro y crema. La parte posterior de la pretina es fruncida. Talla M según la etiqueta original. Precio negociable.",
        "en": "2b bebe skirt with a graphic floral print in coral, yellow, black and cream. The back waistband is gathered. The original label shows size M. Price negotiable."
      },
      "photoNote": skirtPhotoNote,
      "confirmShelfLife": false,
      "images": skirtImages('bebe_abstract_print_skirt_M', [
        ['view1', 'Foto original de la falda', 'Original skirt photo'],
        ['view2', 'Otra foto original', 'Alternate original photo'],
        ['label', 'Etiqueta original · M', 'Original label · M']
      ])
    },
    {
      "id": "victorias-secret-new-york-heart-cardholder",
      "department": "beauty",
      "category": "accessories",
      "brand": "Victoria’s Secret",
      "name": {
        "es": "Tarjetero negro y rosa con llavero corazón",
        "en": "Black & Pink Cardholder with Heart Key Ring"
      },
      "price": 20,
      "salePrice": 12,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "size": "",
      "color": {
        "es": "Negro, rosa y crema · herrajes dorados",
        "en": "Black, pink and cream · gold-tone hardware"
      },
      "quantity": 0,
      "status": "sold",
      "stock": {
        "es": "Vendido",
        "en": "Sold"
      },
      "description": {
        "es": "Tarjetero pequeño de Victoria’s Secret con frente negro, franjas rosa y crema, detalles metálicos y letras «Victoria’s Secret New York» visibles en la fotografía original. Incluye cadena y mosquetón dorado en forma de corazón. La foto también muestra una etiqueta comercial con precio original, que no equivale al precio de venta de Under the Bow.",
        "en": "Small Victoria’s Secret cardholder with a black front, pink and cream stripes, metallic accents, and the original 'Victoria’s Secret New York' lettering visible in the photo. Includes a chain and gold-tone heart-shaped clasp. The photographed retail tag shows an original price, not Under the Bow's selling price."
      },
      "photoNote": {
        "es": "Fotografías del tarjetero real. El collage muestra el frente, el reverso y detalles de la pieza y de su etiqueta original.",
        "en": "Photographs of the actual cardholder. The collage shows the front, back and close-ups of the piece and its original tag."
      },
      "confirmShelfLife": false,
      "images": [
        {
          "src": 'assets/products/accessories/vs_pink_cardholder_collage.webp?v=' + collageVersion,
          "full": 'assets/products/accessories/vs_pink_cardholder_collage.webp?v=' + collageVersion,
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/accessories/vs_pink_cardholder_front.webp",
          "full": "assets/products/accessories/vs_pink_cardholder_front.webp",
          "label": {
            "es": "Frente y marca original",
            "en": "Front and original mark"
          }
        },
        {
          "src": "assets/products/accessories/vs_pink_cardholder_back.webp",
          "full": "assets/products/accessories/vs_pink_cardholder_back.webp",
          "label": {
            "es": "Reverso y mosquetón",
            "en": "Reverse and heart clasp"
          }
        }
      ]
    },
    {
      id: 'old-navy-magenta-floral-bikini-set',
      department: 'women',
      category: 'swimwear',
      brand: 'Old Navy',
      name: {es: 'Bikini de dos piezas floral magenta', en: 'Magenta Floral Two-Piece Bikini Set'},
      price: 35,
      priceUnit: {es: 'el conjunto', en: 'per set'},
      size: 'S',
      color: {es: 'Magenta con flores rosas y naranjas', en: 'Magenta with pink and orange flowers'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 conjunto disponible', en: 'New · 1 set available'},
      description: {
        es: 'Conjunto de bikini Old Navy de dos piezas: top triangular con tirantes anchos para anudar al cuello y parte inferior con lazos laterales. Estampado floral rosa y naranja con follaje oscuro sobre fondo magenta, con forro magenta. Talla S, confirmada por la etiqueta y la propietaria. Hecho en China; conserva etiquetas originales. El precio incluye las dos piezas del conjunto fotografiado.',
        en: 'Old Navy two-piece bikini set with a triangle top, broad halter ties, and side-tie bottoms. Pink and orange flowers with dark foliage on a magenta background, with magenta lining. Size S, confirmed by the label and the owner. Made in China; original tags are attached. The price includes both pieces of the photographed set.'
      },
      photoNote: swimwearNote,
      confirmShelfLife: false,
      images: studioClothingImages('old_navy_floral_bikini_magenta_S')
    },
    {
      id: 'decree-red-brown-floral-bikini-set',
      department: 'women',
      category: 'swimwear',
      brand: 'Decree',
      name: {es: 'Bikini floral rojo y café con volantes', en: 'Red & Brown Floral Ruffle Bikini Set'},
      price: 35,
      priceUnit: {es: 'el conjunto', en: 'per set'},
      size: 'S',
      color: {es: 'Rojo y café con flores multicolor', en: 'Red and brown with multicolor flowers'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 conjunto disponible', en: 'New · 1 set available'},
      description: {
        es: 'Conjunto de bikini Decree de dos piezas en talla S. Top triangular rojo con flores multicolor, tirantes anchos para anudar al cuello y cinta fina café con puntos. Parte inferior café chocolate con un estampado floral diferente y volante en la cintura. Forro rojo. Se conserva la combinación de las dos piezas mostradas en las fotos originales; el precio corresponde al conjunto completo.',
        en: 'Decree two-piece bikini set in size S. Red triangle top with multicolor flowers, broad halter ties, and a slim dotted brown band. Chocolate-brown bottoms have a different floral print and a ruffled waistband. Red lining. The set preserves the two-piece combination shown in the original photographs; the price is for the complete set.'
      },
      photoNote: swimwearNote,
      confirmShelfLife: false,
      images: studioClothingImages('decree_floral_bikini_red_brown_S')
    },
    {
      id: 'old-navy-brown-string-bikini-set',
      department: 'women',
      category: 'swimwear',
      brand: 'Old Navy',
      name: {es: 'Bikini de dos piezas café con lazos', en: 'Chocolate Brown String Bikini Set'},
      price: 30,
      priceUnit: {es: 'el conjunto', en: 'per set'},
      size: 'XS',
      color: {es: 'Café chocolate', en: 'Chocolate brown'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 conjunto disponible', en: 'New · 1 set available'},
      description: {
        es: 'Conjunto de bikini Old Navy de dos piezas en café chocolate liso. Top triangular con base fruncida sobre cordón fino y parte inferior con lazos a los lados. Talla XS, confirmada por la etiqueta y la propietaria. Hecho en China; conserva etiquetas originales. El precio incluye el top y la parte inferior del conjunto fotografiado.',
        en: 'Old Navy two-piece bikini set in solid chocolate brown. Triangle top with gathered cup bases on a fine string, paired with side-tie bottoms. Size XS, confirmed by the label and the owner. Made in China; original tags are attached. The price includes the top and bottoms of the photographed set.'
      },
      photoNote: swimwearNote,
      confirmShelfLife: false,
      images: studioClothingImages('old_navy_string_bikini_brown_XS')
    },
    {
      id: 'american-eagle-favorite-t-long-sleeve',
      department: 'women',
      category: 'tshirts',
      brand: 'American Eagle Outfitters',
      name: {es: 'Camiseta Favorite T de manga larga con gráfico', en: 'Favorite T Graphic Long-Sleeve Top'},
      price: 30,
      priceUnit: noUnit,
      size: 'S/P/CH',
      color: {es: 'Gris claro jaspeado con rosa coral', en: 'Light heather gray with coral pink'},
      quantity: 0,
      status: 'sold',
      saleReportedOn: '2026-12-17',
      salePrice: 25,
      stock: {es: 'Vendida', en: 'Sold'},
      description: {
        es: 'Camiseta American Eagle Favorite T de manga larga raglán, con cuerpo gris claro jaspeado y cuello y puños en gris más oscuro. Gráfico frontal de letras delineadas en rosa coral, distribuido en tres líneas: AMER / ICAN / EAGLE. Espalda lisa y silueta relajada. Etiqueta interior estampada S/P/CH (talla S); hecha en China. Se vende por separado.',
        en: 'American Eagle Favorite T with long raglan sleeves, a light heather-gray body, and darker gray neckline and cuffs. Coral-pink outlined front lettering is arranged in three lines: AMER / ICAN / EAGLE. Plain back and a relaxed silhouette. Printed inner-neck label S/P/CH (Small); made in China. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('american_eagle_favorite_t_gray_S')
    },
    {
      id: 'american-eagle-striped-racerback-tank',
      department: 'women',
      category: 'tops',
      brand: 'American Eagle Outfitters',
      name: {es: 'Top de tirantes coral y gris con espalda deportiva', en: 'Coral & Gray Striped Racerback Tank'},
      price: 25,
      priceUnit: noUnit,
      size: 'S/P',
      color: {es: 'Coral y gris claro', en: 'Coral and light gray'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top American Eagle Outfitters de tirantes con escote redondo y espalda deportiva. Tejido ligero de aspecto jaspeado en coral y gris claro, franjas anchas y cuatro líneas finas coral en la parte inferior. Silueta relajada, bajo curvo y costura central en la espalda. Talla de etiqueta S/P (Small, talla S); hecho en Vietnam. Se vende por separado.',
        en: 'American Eagle Outfitters tank with a scoop neckline and racerback. Lightweight mottled fabric in coral and light gray, with broad bands and four thin coral stripes across the lower body. Relaxed shape, curved hem, and a center-back seam. Label size S/P (Small); made in Vietnam. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('american_eagle_striped_racerback_coral_gray_S')
    },
    {
      id: 'southpole-red-lace-up-top',
      department: 'women',
      category: 'tops',
      brand: 'Southpole',
      name: {es: 'Top rojo y dorado con escote acordonado', en: 'Red & Gold Lace-Up Top'},
      price: 30,
      priceUnit: noUnit,
      size: 'L',
      color: {es: 'Rojo con detalles dorados', en: 'Red with gold details'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top largo sin mangas Southpole en rojo, con escote en V acordonado y ojales dorados. El frente combina el nombre de la marca en letras doradas con motivos ornamentales y detalles de estampado animal. Silueta entallada, fruncidos en los laterales inferiores y espalda lisa con costura central. Talla L; hecho en China según la etiqueta. Se vende por separado.',
        en: 'Long red sleeveless Southpole top with a lace-up V-neck and gold-tone eyelets. Gold brand lettering, ornamental scrolls, and animal-print accents decorate the front. Fitted silhouette, ruching at the lower sides, and a plain back with a center seam. Size L; made in China according to the label. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('southpole_lace_up_top_red_L')
    },
    {
      id: 'bebe-red-slashed-back-top',
      department: 'women',
      category: 'tops',
      brand: '2b bebe',
      name: {es: 'Top rojo coral con espalda de tiras', en: 'Coral Red Slashed-Back Top'},
      price: 25,
      priceUnit: noUnit,
      size: 'L',
      color: {es: 'Rojo coral', en: 'Coral red'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top rojo coral sin mangas 2b bebe, con frente liso y escote redondo profundo. La espalda tiene un panel central de aberturas horizontales y dos columnas laterales de tiras entrelazadas. Corte relajado. Talla L; hecho en Estados Unidos según la etiqueta. Se vende por separado.',
        en: 'Coral red sleeveless 2b bebe top with a plain front and deep scoop neckline. The back has a broad center panel of horizontal slashes and two narrow columns of interlaced strips. Relaxed shape. Size L; made in the USA according to the label. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('2b_bebe_slashed_back_top_red_L')
    },
    {
      id: 'bebe-white-slashed-back-top',
      department: 'women',
      category: 'tops',
      brand: '2b bebe',
      name: {es: 'Top blanco con espalda de tiras', en: 'White Slashed-Back Top'},
      price: 25,
      priceUnit: noUnit,
      size: 'L',
      color: {es: 'Blanco marfil', en: 'Ivory white'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top blanco marfil sin mangas 2b bebe, con frente liso y escote redondo profundo. La espalda tiene un panel central de aberturas horizontales y dos columnas laterales de tiras entrelazadas. Corte relajado. Talla L; hecho en Estados Unidos según la etiqueta. Se vende por separado.',
        en: 'Ivory white sleeveless 2b bebe top with a plain front and deep scoop neckline. The back has a broad center panel of horizontal slashes and two narrow columns of interlaced strips. Relaxed shape. Size L; made in the USA according to the label. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('2b_bebe_slashed_back_top_white_L')
    },
    {
      id: 'american-eagle-marled-knit-top',
      department: 'women',
      category: 'tops',
      brand: 'American Eagle Outfitters',
      name: {es: 'Top de punto jaspeado negro y marfil', en: 'Black & Ivory Marled Knit Top'},
      price: 30,
      priceUnit: noUnit,
      size: 'S/P',
      color: {es: 'Negro y marfil', en: 'Black and ivory'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top sin mangas American Eagle Outfitters de punto jaspeado negro y marfil, con escote redondo y hombros anchos. Frente de tejido calado texturizado, espalda de punto más cerrado y bordes tejidos. Silueta relajada. Etiqueta S/P (Small, talla S); hecho en China. Se vende por separado.',
        en: 'Black and ivory marled knit sleeveless top by American Eagle Outfitters, with a round neckline and broad shoulder straps. Textured open-knit front, a more closely knitted back, and finished knit edges. Relaxed silhouette. Label size S/P (Small); made in China. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('american_eagle_marled_knit_top_black_ivory_S')
    },
    {
      id: 'bebe-white-pinstripe-trousers',
      department: 'women',
      category: 'trousers',
      brand: '2b bebe',
      name: {es: 'Pantalón blanco de rayas sutiles', en: 'White Pinstripe Trousers'},
      price: 45,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Blanco', en: 'White'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Pantalón blanco 2b bebe de largo completo con rayas verticales sutiles. Pretina ancha con trabillas, bolsillos delanteros de vivo y bolsillos posteriores con botón. Pierna recta con ligera amplitud hacia el bajo. Talla M; hecho en Vietnam según la etiqueta.',
        en: 'Full-length white 2b bebe trousers with subtle vertical pinstripes. A broad waistband with belt loops, front welt pockets, and buttoned back pockets. Straight legs with a slight widening toward the hem. Size M; made in Vietnam according to the label.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('2b_bebe_pinstripe_trousers_white_M')
    },
    {
      id: 'bebe-white-studded-cutout-top',
      department: 'women',
      category: 'tops',
      brand: '2b bebe',
      name: {es: 'Top blanco con tachuelas y abertura frontal', en: 'White Studded Cutout Top'},
      price: 35,
      priceUnit: noUnit,
      size: 'S',
      color: {es: 'Blanco', en: 'White'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top blanco sin mangas 2b bebe con tachuelas y pedrería plateadas en la parte superior. Abertura horizontal a la altura del pecho, silueta entallada y cremallera en el centro de la espalda. Talla S; hecho en Estados Unidos según la etiqueta. Se vende por separado.',
        en: 'White sleeveless 2b bebe top with silver studs and faceted embellishments across the upper front. A horizontal chest cutout, fitted silhouette, and center-back zip closure. Size S; made in the USA according to the label. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('2b_bebe_studded_cutout_top_white_S')
    },
    {
      id: 'bebe-black-studded-cutout-top',
      department: 'women',
      category: 'tops',
      brand: '2b bebe',
      name: {es: 'Top negro con tachuelas y abertura frontal', en: 'Black Studded Cutout Top'},
      price: 35,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Negro', en: 'Black'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Top negro sin mangas 2b bebe con tachuelas plateadas y detalles facetados en la parte superior. Abertura horizontal a la altura del pecho, silueta entallada y cremallera en el centro de la espalda. Talla M; hecho en Estados Unidos según la etiqueta. Se vende por separado.',
        en: 'Black sleeveless 2b bebe top with silver studs and faceted embellishments across the upper front. A horizontal chest cutout, fitted silhouette, and center-back zip closure. Size M; made in the USA according to the label. Sold separately.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: studioClothingImages('2b_bebe_studded_cutout_top_black_M')
    },
    {
      id: 'pink-vneck-tshirt',
      department: 'women',
      category: 'tshirts',
      brand: "Victoria's Secret PINK",
      name: {es: 'Camiseta PINK Nation con cuello en V', en: 'PINK Nation V-neck T-shirt'},
      price: 25,
      priceUnit: noUnit,
      size: 'L',
      color: {es: 'Blanco', en: 'White'},
      stock: clothingStock,
      description: {
        es: 'Camiseta blanca PINK Nation con cuello en V. Talla L.',
        en: 'White PINK Nation V-neck T-shirt. Size L.'
      },
      photoNote: clothingNote,
      confirmShelfLife: false,
      images: clothingImages('victorias_secret_pink_tshirt_white_L', false)
    },
    {
      id: 'bebe-snakeskin-skirt',
      department: 'women',
      category: 'skirts',
      brand: '2b bebe',
      name: {es: 'Minifalda de lentejuelas', en: 'Snakeskin Sequin Mini Skirt'},
      price: 45,
      priceNegotiable: false,
      priceUnit: noUnit,
      size: 'S',
      color: {es: 'Gris', en: 'Gray'},
      stock: clothingStock,
      description: {
        es: 'Minifalda gris de lentejuelas con estampado de serpiente. Talla S.',
        en: 'Gray sequin mini skirt with a snakeskin pattern. Size S.'
      },
      photoNote: clothingNote,
      confirmShelfLife: false,
      images: clothingImages('bebe_skirt_snakeskin_S', false)
    },
    {
      id: 'bebe-sequin-top',
      department: 'women',
      category: 'tops',
      brand: '2b bebe',
      name: {es: 'Top de lentejuelas sin tirantes', en: 'Strapless Sequin Tube Top'},
      price: 35,
      priceUnit: noUnit,
      size: 'S',
      color: {es: 'Rojo', en: 'Red'},
      stock: clothingStock,
      description: {
        es: 'Top rojo de lentejuelas, de corte tubo y sin tirantes. Talla S.',
        en: 'Red strapless sequin tube top. Size S.'
      },
      photoNote: clothingNote,
      confirmShelfLife: false,
      images: clothingImages('2b_bebe_sequin_tube_top_red_S', false)
    },
    {
      id: 'papaya-peplum-top',
      department: 'women',
      category: 'tops',
      brand: 'Papaya',
      name: {es: 'Top peplum con lunares metálicos', en: 'Metallic Polka Dot Peplum Top'},
      price: 25,
      priceUnit: noUnit,
      size: 'S',
      color: {es: 'Rojo coral', en: 'Coral red'},
      stock: clothingStock,
      description: {
        es: 'Top peplum rojo coral con lunares metálicos. Talla S.',
        en: 'Coral-red peplum top with metallic polka dots. Size S.'
      },
      photoNote: clothingNote,
      confirmShelfLife: false,
      images: clothingImages('papaya_peplum_top_coral_red_S', true)
    },
    {
      id: 'xoxo-animal-print-top',
      department: 'women',
      category: 'tops',
      brand: 'XOXO',
      name: {es: 'Top fruncido con estampado animal', en: 'Ruched Animal-Print Camisole'},
      price: 30,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Rojo y negro', en: 'Red and black'},
      stock: clothingStock,
      description: {
        es: 'Top de tirantes fruncido con estampado animal en rojo y negro. Talla M.',
        en: 'Ruched camisole top with a red and black animal print. Size M.'
      },
      photoNote: clothingNote,
      confirmShelfLife: false,
      images: clothingImages('xoxo_animal_print_top_red_black_M', false)
    },
    {
      id: 'planet-gold-strapless-top',
      department: 'women',
      category: 'tops',
      brand: 'Planet Gold Couture',
      name: {es: 'Top negro sin tirantes', en: 'Black Strapless Top'},
      price: 25,
      priceUnit: noUnit,
      size: 'S',
      color: {es: 'Negro', en: 'Black'},
      quantity: 1,
      stock: {es: 'Nuevo con etiqueta original · 1 disponible', en: 'New with original tag · 1 available'},
      description: {
        es: 'Top negro liso sin tirantes de Planet Gold Couture, talla S. Escote alargado y ligeramente angular, con bordes exteriores sutilmente puntiagudos y un pequeño corte en el centro del frente. Se ajusta al busto y la cintura, con una leve amplitud hacia el bajo. Cierre de cremallera en el centro de la espalda. Nuevo con etiqueta original. Composición según la etiqueta: 70% poliéster, 25% rayón y 5% spandex. Hecho en Camboya.',
        en: 'Plain black strapless top by Planet Gold Couture, size S. Elongated, gently angular neckline with subtly pointed outer edges and a small center-front notch. Fitted through the bust and waist, with slight widening toward the hem. Center-back zip closure. New with its original tag. Label composition: 70% polyester, 25% rayon, and 5% spandex. Made in Cambodia.'
      },
      photoNote: {
        es: 'Imágenes reconstruidas con IA a partir de las fotografías originales y las aclaraciones de la tienda. La vista lateral es estimada; la forma y el ajuste son ilustrativos. La etiqueta original sirve como referencia para los datos de la prenda.',
        en: 'Images reconstructed with AI from the original photographs and the shop’s clarifications. The side view is estimated; shape and fit are illustrative. The original label is the reference for the garment details.'
      },
      confirmShelfLife: false,
      images: [
        ['collage', 'Collage', 'Collage'],
        ['front', 'Frente', 'Front'],
        ['back', 'Espalda', 'Back'],
        ['side', 'Lado', 'Side']
      ].map(([view, es, en]) => {
        const path = clothingFolder + 'planet_gold_couture_strapless_top_black_S_' + view + (view === 'collage' ? '.webp?v=' + collageVersion : '.png?v=20261203-shape-zip-1');
        return {src: path, full: path, label: {es, en}};
      })
    },
    {
      id: 'victorias-secret-navy-logo-underwear',
      cut: {es: "Panty clásico", en: "Brief"},
      department: 'women',
      category: 'underwear',
      underwearStyle: 'plain',
      brand: "Victoria's Secret",
      name: {es: 'Panty azul marino con logo en la cintura', en: 'Navy Logo-Waistband Underwear'},
      price: 13,
      priceUnit: {es: 'c/u', en: 'each'},
      size: 'M',
      color: {es: 'Azul marino', en: 'Navy blue'},
      quantity: 1,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: "Panty azul marino Victoria's Secret con pretina elástica de la marca y bordes lisos. Talla M.",
        en: "Navy blue Victoria's Secret underwear with a branded elastic waistband and plain trim. Size M."
      },
      photoNote: underwearNote,
      confirmShelfLife: false,
      images: underwearImages('victorias_secret_logo_waistband_underwear_navy_M')
    },
    {
      id: 'victorias-secret-white-lace-underwear',
      cut: {es: "Panty clásico", en: "Brief"},
      material: {es: "Ribetes de encaje en cintura y piernas", en: "Lace trim at waist and leg openings"},
      department: 'women',
      category: 'underwear',
      underwearStyle: 'lace',
      brand: "Victoria's Secret",
      name: {es: 'Panty blanco con ribete de encaje', en: 'White Lace-Trim Underwear'},
      price: 13,
      priceUnit: {es: 'c/u', en: 'each'},
      size: 'M',
      color: {es: 'Blanco', en: 'White'},
      quantity: 6,
      stock: {es: 'Nuevo · 6 disponibles', en: 'New · 6 available'},
      description: {
        es: "Panty blanco Victoria's Secret con ribete de encaje en la cintura y las aberturas de las piernas. Talla M.",
        en: "White Victoria's Secret underwear with lace trim at the waist and leg openings. Size M."
      },
      photoNote: underwearNote,
      confirmShelfLife: false,
      images: underwearImages('victorias_secret_lace_trim_underwear_white_M')
    },
    {
      id: 'victorias-secret-heart-print-underwear',
      cut: {es: "Panty clásico", en: "Brief"},
      department: 'women',
      category: 'underwear',
      underwearStyle: 'print',
      brand: "Victoria's Secret",
      name: {es: 'Panty con corazones y puntos', en: 'Hearts & Dots Print Underwear'},
      price: 13,
      priceUnit: {es: 'c/u', en: 'each'},
      size: 'M',
      color: {es: 'Rosa pálido con negro', en: 'Pale blush with black'},
      quantity: 3,
      stock: {es: 'Nuevo · 3 disponibles', en: 'New · 3 available'},
      description: {
        es: "Panty Victoria's Secret en rosa pálido con pequeños corazones y puntos negros, pretina de la marca y bordes lisos. Talla M.",
        en: "Pale blush Victoria's Secret underwear with small black hearts and dots, a branded waistband, and plain trim. Size M."
      },
      photoNote: underwearNote,
      confirmShelfLife: false,
      images: underwearImages('victorias_secret_heart_print_underwear_blush_M')
    },
    {
      id: 'victorias-secret-pink-logo-underwear',
      department: 'women',
      category: 'underwear',
      underwearStyle: 'plain',
      brand: "Victoria's Secret",
      name: {es: 'Panty rosa con logo en la cintura', en: 'Pink Logo-Waistband Underwear'},
      price: 13,
      priceUnit: {es: 'c/u', en: 'each'},
      size: 'M',
      color: {es: 'Rosa pálido', en: 'Pale pink'},
      quantity: 2,
      stock: {es: 'Nuevo · 2 disponibles', en: 'New · 2 available'},
      description: {
        es: "Panty rosa pálido Victoria's Secret con pretina elástica de la marca y bordes lisos. Talla M.",
        en: "Pale pink Victoria's Secret underwear with a branded elastic waistband and plain trim. Size M."
      },
      photoNote: underwearNote,
      confirmShelfLife: false,
      images: underwearImages('victorias_secret_logo_waistband_underwear_pink_M')
    },
    {
      id: 'victorias-secret-black-lace-underwear',
      material: {es: "Ribetes de encaje en cintura y piernas", en: "Lace trim at waist and leg openings"},
      department: 'women',
      category: 'underwear',
      underwearStyle: 'lace',
      brand: "Victoria's Secret",
      name: {es: 'Panty negro con ribete de encaje', en: 'Black Lace-Trim Underwear'},
      price: 13,
      priceUnit: {es: 'c/u', en: 'each'},
      size: 'M',
      color: {es: 'Negro', en: 'Black'},
      quantity: 4,
      stock: {es: 'Nuevo · 4 disponibles', en: 'New · 4 available'},
      description: {
        es: "Panty negro Victoria's Secret con ribete de encaje en la cintura y las aberturas de las piernas. Talla M.",
        en: "Black Victoria's Secret underwear with lace trim at the waist and leg openings. Size M."
      },
      photoNote: underwearNote,
      confirmShelfLife: false,
      images: underwearImages('victorias_secret_lace_trim_underwear_black_M', 'front_ghost')
    },
    {
      id: 'victorias-secret-black-logo-underwear',
      department: 'women',
      category: 'underwear',
      underwearStyle: 'plain',
      brand: "Victoria's Secret",
      name: {es: 'Panty negro con logo en la cintura', en: 'Black Logo-Waistband Underwear'},
      price: 13,
      priceUnit: {es: 'c/u', en: 'each'},
      size: 'M',
      color: {es: 'Negro', en: 'Black'},
      quantity: 2,
      stock: {es: 'Nuevo · 2 disponibles', en: 'New · 2 available'},
      description: {
        es: "Panty negro Victoria's Secret con pretina elástica de la marca y bordes lisos. Talla M.",
        en: "Black Victoria's Secret underwear with a branded elastic waistband and plain trim. Size M."
      },
      photoNote: underwearNote,
      confirmShelfLife: false,
      images: [
        {
          src: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_collage.webp?v=' + collageVersion,
          full: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_collage.webp?v=' + collageVersion,
          label: {es: 'Collage', en: 'Collage'}
        },
        {
          src: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_front.png',
          full: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_front.png',
          label: {es: 'Frente', en: 'Front'}
        },
        {
          src: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_back.png',
          full: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_back.png',
          label: {es: 'Espalda', en: 'Back'}
        },
        {
          src: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_side.png',
          full: clothingFolder + 'victorias_secret_logo_waistband_underwear_black_M_side.png',
          label: {es: 'Lado', en: 'Side'}
        }
      ]
    },
    {
      id: 'merona-striped-polo',
      department: 'men',
      category: 'polos',
      brand: 'Merona',
      name: {es: 'Polo de rayas de manga corta', en: 'Short-Sleeve Striped Polo'},
      price: 25,
      priceUnit: noUnit,
      size: 'L',
      color: {es: 'Azul marino y blanco marfil', en: 'Navy and ivory white'},
      quantity: 1,
      stock: mensStock,
      description: {
        es: 'Polo Merona de manga corta con rayas horizontales, cuello azul marino liso y bolsillo en el pecho. Talla L. La etiqueta indica 60% algodón y 40% poliéster.',
        en: 'Merona short-sleeve polo with horizontal stripes, a solid navy collar, and a chest pocket. Size L. The label lists 60% cotton and 40% polyester.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: mensImages('merona_striped_polo_navy_L')
    },
    {
      id: 'alfani-striped-shirt-m',
      department: 'men',
      category: 'dressshirts',
      brand: 'Alfani',
      name: {es: 'Camisa de vestir de rayas finas', en: 'Fine Stripe Dress Shirt'},
      price: 45,
      priceUnit: noUnit,
      size: 'M',
      color: {es: 'Azul y gris oscuro', en: 'Blue and charcoal'},
      quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {
        es: 'Camisa Alfani de manga larga con cuello en punta, bolsillo con botón en el pecho y puños abotonados. Las rayas verticales cambian a horizontales en los puños y en la parte superior de la espalda.',
        en: 'Long-sleeve Alfani shirt with a pointed collar, buttoned chest pocket and button cuffs. Fine vertical stripes run horizontally across the cuffs and back yoke.'
      },
      photoNote: fabricPhotoNote,
      confirmShelfLife: false,
      images: productImages('alfani-striped-shirt-m', [
        ['collage.webp', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side'],
        ['fabric.webp', 'Tejido y bolsillo · foto real', 'Fabric and pocket · actual photo']
      ])
    },
    {
      id: 'kirkland-gingham-dress-shirt',
      department: 'men',
      category: 'dressshirts',
      brand: 'Kirkland Signature',
      name: {es: 'Camisa de vestir gingham Non-Iron', en: 'Non-Iron Gingham Dress Shirt'},
      price: 35,
      priceUnit: noUnit,
      size: '16½″ · 34″',
      color: {es: 'Azul marino y blanco', en: 'Navy and white'},
      quantity: 1,
      stock: mensStock,
      description: {
        es: 'Camisa de vestir Kirkland Signature de manga larga, con cuadros gingham pequeños y cuello abotonado. Etiqueta Non-Iron: 100% algodón de fibra extralarga. Cuello de 16½ pulgadas y manga de 34 pulgadas, tal como figura en la etiqueta.',
        en: 'Kirkland Signature long-sleeve dress shirt with small gingham checks and a button-down collar. Labeled Non-Iron and 100% extra-long-staple cotton. Neck 16½ inches and sleeve 34 inches, exactly as shown on the label.'
      },
      photoNote: mensPhotoNote,
      confirmShelfLife: false,
      images: mensImages('kirkland_signature_gingham_shirt_navy_white_16_5_34')
    },
    {
      id: 'club-room-plaid-dress-shirt',
      department: 'men',
      category: 'dressshirts',
      brand: 'Club Room',
      name: {es: 'Camisa de vestir tartán Easy Care', en: 'Easy Care Tartan Dress Shirt'},
      price: 50,
      priceNegotiable: false,
      priceUnit: noUnit,
      size: '16½″ · 32/33″',
      color: {es: 'Verde y azul marino con líneas claras', en: 'Green and navy with pale lines'},
      quantity: 1,
      stock: {es: 'Nuevo en empaque original · 1 disponible', en: 'New in original packaging · 1 available'},
      description: {
        es: 'Camisa de vestir de manga larga Club Room, línea The Estate Dress Shirt / Easy Care, en tartán verde y azul marino con cuello abotonado. El empaque identifica el estampado como Irish Tartan. Cuello de 16½ pulgadas y manga de 32/33 pulgadas.',
        en: 'Club Room long-sleeve shirt from The Estate Dress Shirt / Easy Care line, in green and navy tartan with a button-down collar. The packaging names the pattern Irish Tartan. Neck 16½ inches and sleeve 32/33 inches.'
      },
      photoNote: {
        es: 'Visualización de catálogo creada con IA a partir de las fotos de la camisa en su empaque original. Las vistas extendidas, los detalles no visibles y el ajuste son ilustrativos.',
        en: 'AI catalog visualization based on photographs of the shirt in its original packaging. Unfolded views, unseen construction details, and displayed fit are illustrative.'
      },
      confirmShelfLife: false,
      images: mensImages('club_room_estate_plaid_shirt_green_16_5_32_33')
    },
    {
      id: 'van-heusen-windowpane-dress-shirt',
      department: 'men',
      category: 'dressshirts',
      brand: 'Van Heusen',
      name: {es: 'Camisa de vestir de cuadros ventana', en: 'Windowpane Dress Shirt'},
      price: 50,
      priceUnit: noUnit,
      size: 'M (15–15½″)',
      color: {es: 'Azul con líneas claras', en: 'Blue with pale lines'},
      quantity: 1,
      stock: mensStock,
      description: {
        es: 'Camisa de vestir Van Heusen de manga larga, azul con finas líneas claras que forman cuadros ventana, cuello de puntas lisas y botones claros. Talla M; la etiqueta indica cuello de 15 a 15½ pulgadas.',
        en: 'Van Heusen long-sleeve dress shirt in blue with fine pale windowpane checks, a plain pointed collar, and light buttons. Size M; the label shows a 15–15½-inch neck.'
      },
      photoNote: {
        es: 'Visualización de catálogo creada con IA a partir de la foto original de la camisa doblada. Las vistas extendidas, los detalles no visibles y el ajuste son ilustrativos.',
        en: 'AI catalog visualization based on the original folded-shirt photograph. Unfolded views, unseen construction details, and displayed fit are illustrative.'
      },
      confirmShelfLife: false,
      images: mensImages('van_heusen_windowpane_shirt_blue_M')
    },
    {
      id: 'lancome-estuche',
      department: 'beauty',
      category: 'cases',
      brand: 'Lancôme Paris',
      name: {es: 'Estuche de maquillaje Lancôme', en: 'Lancôme Makeup Case'},
      price: 26,
      priceUnit: noUnit,
      size: '',
      color: noColor,
      stock: {es: 'Nuevo · 1 disponible', en: 'New · 1 available'},
      description: {
        es: 'Estuche negro de exterior acanalado con asa, cierre y una rosa de tela en el frente. El interior tiene forro rojo y un bolsillo fruncido. Se vende vacío.',
        en: 'Black ribbed makeup case with a carrying handle, zip closure and a fabric rose on the front. The red lining has a gathered pocket. Sold empty.'
      },
      photoNote: {
        es: 'Fotos editadas con IA a partir de las imágenes del estuche.',
        en: 'Catalog photos edited with AI from photos of this case.'
      },
      confirmShelfLife: false,
      images: productImages('beauty/lancome-case', [
        ['collage.webp?v=' + collageVersion, 'Collage', 'Collage'],
        ['front.webp', 'Frente', 'Front'],
        ['top.webp', 'Desde arriba', 'From above'],
        ['interior.webp', 'Interior y etiqueta', 'Interior and label']
      ])
    },
    {
      id: 'lancome-ribete-rojo',
      department: 'beauty',
      category: 'cases',
      brand: 'Lancôme',
      name: {es: 'Estuche Lancôme con ribete rojo', en: 'Lancôme Red-Trim Makeup Case'},
      price: 28,
      quantity: 2,
      priceUnit: noUnit,
      size: '',
      color: noColor,
      stock: {es: 'Nuevo · 2 disponibles', en: 'New · 2 available'},
      description: {
        es: 'Estuche negro con motivos tejidos, ribete rojo y dos tiradores en forma de torre Eiffel. El interior rojo tiene un bolsillo fruncido y una etiqueta que dice «Designed Exclusively For Lancôme».',
        en: 'Black patterned case with red piping and two Eiffel Tower zipper pulls. The red lining has a gathered pocket and a label reading “Designed Exclusively For Lancôme”.'
      },
      photoNote: {
        es: 'Fotos editadas con IA a partir de las imágenes del estuche.',
        en: 'Catalog photos edited with AI from photos of this case.'
      },
      confirmShelfLife: false,
      images: productImages('beauty/lancome-red-trim', [
        ['collage.webp?v=' + collageVersion, 'Collage', 'Collage'],
        ['front.webp?v=2', 'Frente', 'Front'],
        ['top.webp', 'Desde arriba', 'From above'],
        ['interior.webp', 'Interior y etiqueta', 'Interior and label'],
        ['base.webp', 'Base', 'Base'],
        ['reverse.webp?v=2', 'Reverso', 'Back']
      ])
    },
    {
      id: 'jones-collection-burgundy-satin-knit-top',
      galleryViewCount: 6,
      department: 'women', category: 'tops', brand: 'Jones New York Collection',
      name: {es: 'Top rojo sin mangas de satén y punto', en: 'Burgundy Satin-and-Knit Sleeveless Top'},
      price: 45, priceUnit: noUnit, size: 'M',
      color: {es: 'Rojo cereza oscuro', en: 'Deep cherry red'},
      quantity: 1,
      stock: {es: 'Con etiqueta original · 1 disponible', en: 'Original tag attached · 1 available'},
      description: {
        es: 'Top sin mangas Jones New York Collection, talla M. Delantero de tejido liso y lustroso, espalda de punto, escote redondo y bordes y pretina acanalados. Conserva su etiqueta de cartón; fabricado en China según la etiqueta interior.',
        en: 'Jones New York Collection sleeveless top in size M. Smooth, lustrous front, knit back, round neckline, and ribbed collar, armhole trims, and hem. Original paper tag attached; made in China according to its sewn label.'
      },
      photoNote: {
        es: 'Las vistas de maniquí invisible se crearon con IA a partir de fotos originales del frente y la espalda. El ajuste y el perfil son ilustrativos. La etiqueta reproducida es una fotografía original de esta misma prenda.',
        en: 'Ghost-mannequin views were AI-assisted using original front and back photographs. Fit and side view are illustrative. The label image is an original photo of this item.'
      },
      images: garmentGallery('jones-collection-burgundy-satin-knit-top', false).concat(
        productImages('clothes/jones-collection-burgundy-satin-knit-top', [
          ['front-detail.webp', 'Frente de satén · foto real', 'Satin front · actual photo'],
          ['back-detail.webp', 'Espalda de punto · foto real', 'Knit back · actual photo'],
          ['label.webp', 'Etiqueta original', 'Original label']
        ])
      )
    },
    {
      id: 'carters-whale-2way-zip-sleeper-9m',
      department: 'kids', category: 'sleepers', brand: 'Carter’s',
      name: {es: 'Pijama enteriza con ballenas y cierre doble', en: 'Whale-Print Two-Way-Zip Footed Sleeper'},
      price: 20, priceUnit: noUnit, size: '9 M',
      color: {es: 'Gris claro y azul grisáceo', en: 'Light gray and slate blue'},
      quantity: 1,
      stock: {es: 'Con etiquetas originales · 1 disponible', en: 'Original tags attached · 1 available'},
      description: {
        es: 'Pijama enteriza Carter’s de 9 meses, manga larga y pies cubiertos. Estampado de ballenas azules sobre fondo gris con pequeños detalles anaranjados. Cierre frontal de dos vías y solapa protectora en el cuello. Conserva etiquetas originales.',
        en: 'Carter’s footed one-piece sleeper, size 9 months, with long sleeves. Blue whale print on light gray with small orange accents, a front two-way zipper, and a protective neckline tab. Original tags attached.'
      },
      photoNote: {
        es: 'El collage y las imágenes adicionales muestran la prenda fotografiada por su parte delantera, junto a detalles reales del cierre y la etiqueta de talla. No se dispone de una fotografía de la espalda; no se ha inventado una vista posterior.',
        en: 'The collage and other gallery images show the actual photographed front, zipper details, and size marking. No original back photograph was supplied, so a back view has not been invented.'
      },
      images: productImages('kids/carters-whale-2way-zip-sleeper-9m', [
        ['collage.webp?v=20261203-baby-1', 'Collage', 'Collage'],
        ['front.webp', 'Frente', 'Front'],
        ['zip-detail.webp', 'Cierre de dos vías · detalle original', 'Two-way zipper · original detail'],
        ['label.webp', 'Etiqueta original · 9 meses', 'Original label · 9 months']
      ])
    },
    {
      id: 'gerber-white-bodysuit-3-6m',
      galleryViewCount: 4,
      department: 'kids', category: 'bodysuits', brand: 'Gerber',
      name: {es: 'Body blanco liso de manga corta', en: 'Plain White Short-Sleeve Onesie'},
      price: 9, priceUnit: {es: 'c/u', en: 'each'}, size: '3–6 M',
      color: {es: 'Blanco', en: 'White'},
      quantity: 6,
      stock: {es: '6 unidades disponibles · precio por unidad', en: '6 available · price per piece'},
      description: {
        es: 'Body blanco Gerber Onesies®, talla 3 a 6 meses, manga corta, hombros cruzados y cierre inferior con tres broches a presión. Seis unidades del mismo modelo; se puede consultar por una o varias, hasta agotar existencias. La etiqueta indica fabricación en Etiopía.',
        en: 'White Gerber Onesies® bodysuit in size 3–6 months, with short sleeves, overlapping shoulder openings, and three bottom snaps. Six units of this same style are available individually or together. The label indicates made in Ethiopia.'
      },
      photoNote: {
        es: 'La foto original muestra una unidad representativa de las seis y su etiqueta. Frente, espalda y perfil de catálogo son recreaciones con IA; la espalda, el perfil y el ajuste son ilustrativos. El recorte de la etiqueta procede de la foto original. No se ha confirmado la composición textil.',
        en: 'The original photo shows one representative of six pieces and its label. The catalog front, back and side were recreated with AI; the back, side and fit are illustrative. The label crop is from the original photo. Fabric composition is unconfirmed.'
      },
      images: productImages('kids/gerber-white-onesie-3-6m', [
        ['collage.webp?v=20261203-baby-1', 'Collage · 6 disponibles', 'Collage · 6 available'],
        ['front.webp', 'Frente', 'Front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Perfil ilustrativo', 'Illustrative side'],
        ['label.webp', 'Etiqueta original · talla 3–6 M', 'Original size label · 3–6 M']
      ])
    },
    {
      id: '32-degrees-heat-thermal-shirts',
      galleryViewCount: 4,
      department: 'women', category: 'tops', brand: '32 Degrees HEAT',
      name: {es: 'Camisetas térmicas de manga larga', en: 'Long-Sleeve Thermal Insulating Tops'},
      price: 20, priceUnit: {es: 'por camiseta', en: 'per shirt'},
      size: 'M (negro; blanco por confirmar)',
      sizeDisplay: {es: 'M en negro, blanco por confirmar', en: 'M in black, white size unconfirmed'},
      color: {es: "Negro y blanco", en: "Black and white"},
      variantKind: 'style',
      variants: [
        {id: 'negro', name: {es: 'Negro · talla M', en: 'Black · size M'}, quantity: 2, imageIndex: 1},
        {id: 'blanco', name: {es: 'Blanco · talla por confirmar', en: 'White · size unconfirmed'}, quantity: 1, imageIndex: 2},
        {id: 'morado', name: {es: 'Morado jaspeado · talla M', en: 'Heather purple · size M'}, quantity: 0, status: "sold", imageIndex: 3}
      ],
      stock: {es: "3 disponibles · 2 negras y 1 blanca", en: "3 available · 2 black and 1 white"},
      description: {
        es: "Camisetas térmicas 32 Degrees HEAT de manga larga y cuello redondo. Las negras son talla M. La talla de la blanca está por confirmar.",
        en: "32 Degrees HEAT long-sleeve thermal crewnecks. The black shirts are size M. The white shirt size is unconfirmed."
      },
      photoNote: {
        es: 'Collage y vistas por color con maniquí invisible, ilustrativas y creadas con IA a partir de fotografías originales. El acercamiento de la etiqueta negra proviene de la foto original. La composición textil, el ajuste exacto y la talla blanca no están verificados.',
        en: 'The collage and color views are illustrative AI-assisted ghost-mannequin images based on original garment photographs. The black label detail is cropped from an original photograph. Fabric composition, exact fit and white shirt size are unverified.'
      },
      images: productImages('clothes/32-degrees-heat-thermal', [
        ['collage.webp?v=20261203-thermal-1', 'Collage de los tres colores', 'Three-color collage'],
        ['negro.webp', 'Negro', 'Black'],
        ['blanco.webp', 'Blanco', 'White'],
        ['morado.webp', 'Morado jaspeado · agotado', 'Heather purple · sold out'],
        ['etiqueta-original.webp', 'Etiqueta original negra', 'Original black label']
      ])
    },
    {
      id: 'aeropostale-canvas-tote-colors',
      department: 'beauty', category: 'accessories', brand: 'Aéropostale',
      name: {es: 'Bolso de tela Aéropostale Aero · tres colores', en: 'Aéropostale Aero Canvas Tote · Three Colors'},
      price: 25,
      priceUnit: {es: 'por bolso', en: 'per tote'},
      size: '',
      color: {es: 'Verde salvia, amarillo y gris pizarra', en: 'Sage green, yellow and slate gray'},
      variantKind: 'style',
      variants: [
        {id: 'verde', name: {es: 'Verde salvia · bordado azul marino', en: 'Sage green · navy embroidery'}, quantity: 1, status: 'held', imageIndex: 0},
        {id: 'amarillo', name: {es: 'Amarillo · bordado rosado', en: 'Yellow · pink embroidery'}, quantity: 1, status: 'held', imageIndex: 1},
        {id: 'gris', name: {es: 'Gris pizarra · bordado turquesa', en: 'Slate gray · turquoise embroidery'}, quantity: 0, status: 'sold', imageIndex: 2}
      ],
      stock: {es: 'Gris vendido · Verde y amarillo temporalmente no disponibles', en: 'Gray sold · Green and yellow temporarily unavailable'},
      description: {
        es: 'Bolso de tela Aéropostale con asas de cinta color crema, costuras reforzadas, base redondeada, estampado frontal desgastado con «Est. 1987» y bordado «Aero». Tres unidades distintas: verde salvia con bordado azul marino, amarillo con bordado rosado y gris pizarra con bordado turquesa. El reverso es liso. El interior muestra forro floral y etiqueta original Aéropostale; las etiquetas legibles en los bolsos amarillo y gris indican 100 % algodón. Precio por bolso: US$25.',
        en: 'Aéropostale canvas-style tote with cream webbing handles, reinforced stitching, rounded bottom, distressed «Est. 1987» front graphic and embroidered «Aero» script. Three distinct pieces: sage green with navy embroidery, yellow with pink embroidery, and slate gray with turquoise embroidery. Plain reverse. Floral lining and original Aéropostale labels are visible; the readable yellow and gray labels indicate 100% cotton. Price per tote: US$25.'
      },
      photoNote: {es:'Imagen de estudio ilustrativa, reconstruida con IA a partir de fotografías del bolso original. Se presenta erguido, con volumen natural, sobre fondo blanco. Las proporciones y el calce pueden variar respecto al producto físico. No se muestran fotografías con el fondo de una habitación.', en:'Illustrative AI-assisted studio image based on photographs of the actual bag. Shown upright with natural volume on white; proportions and shape may differ from the physical item. No room-background photographs are shown.'},
      images: productImages('bags/studio-v2', [['aero-verde.webp?v=20261203-studio-bags-1', 'Verde salvia · foto de estudio', 'Sage green · studio view'], ['aero-amarillo.webp?v=20261203-studio-bags-1', 'Amarillo · foto de estudio', 'Yellow · studio view'], ['aero-gris.webp?v=20261203-studio-bags-1', 'Gris pizarra · foto de estudio', 'Slate gray · studio view']])
     
    },
    {
      id: 'aeropostale-athletic-cream-brown-tote',
      department: 'beauty', category: 'accessories', brand: 'Aéropostale',
      name: {es: 'Bolso crema Athletic Dept. con asas marrones', en: 'Cream Athletic Dept. Tote with Brown Straps'},
      price: 25, priceUnit: noUnit, size: '',
      color: {es: 'Crema, turquesa y marrón', en: 'Cream, turquoise and brown'},
      quantity: 1, stock: {es: '1 bolso disponible', en: '1 tote available'},
      description: {
        es: 'Bolso de tela color crema con bordado AÉROPOSTALE Athletic Dept. 87 N.Y. CITY en turquesa y azul oscuro. Tiene asas largas marrones de símil cuero, sujetas con remaches y ojales metálicos, parte trasera lisa, costuras visibles y forro azul marino de lunares blancos. La etiqueta original indica «Imitation Leather» y fabricación en China. Una pieza disponible; precio: US$25.',
        en: 'Cream fabric tote with AÉROPOSTALE Athletic Dept. 87 N.Y. CITY turquoise and navy embroidery. Long brown imitation-leather straps attached with metal studs and grommets, plain reverse, visible seams and navy lining with white polka dots. Original label states «Imitation Leather» and made in China. One available; price: US$25.'
      },
      photoNote: {es:'Imagen de estudio ilustrativa, reconstruida con IA a partir de fotografías del bolso original. Se presenta erguido, con volumen natural, sobre fondo blanco. Las proporciones y el calce pueden variar respecto al producto físico. No se muestran fotografías con el fondo de una habitación.', en:'Illustrative AI-assisted studio image based on photographs of the actual bag. Shown upright with natural volume on white; proportions and shape may differ from the physical item. No room-background photographs are shown.'},
      images: productImages('bags/studio-v2', [['aero-athletic.webp?v=20261203-studio-bags-1', 'Frente · foto de estudio', 'Front · studio view']])
     
    },
    {
      id: 'pink-eat-sleep-beach-tote',
      department: 'beauty', category: 'accessories', brand: 'Victoria’s Secret PINK',
      name: {es: 'Bolso fucsia EAT SLEEP BEACH REPEAT', en: 'Hot Pink Eat Sleep Beach Repeat Tote'},
      price: 25, priceUnit: noUnit, size: '',
      color: {es: 'Fucsia intenso', en: 'Hot pink'},
      quantity: 1, stock: {es: '1 bolso disponible · etiqueta con precio', en: '1 tote available · priced tag attached'},
      description: {
        es: 'Bolso tote fucsia de PINK con letras negras EAT SLEEP BEACH REPEAT y #PINKSPRINGBREAK en el frente, reverso de tela rosa liso, asas a juego y base con costuras marcadas. Conserva etiqueta PINK con precio manuscrito de US$25. Una unidad disponible.',
        en: 'Hot-pink PINK tote with black EAT SLEEP BEACH REPEAT and #PINKSPRINGBREAK lettering on the front, solid pink reverse, matching handles and stitched bottom panel. Attached PINK tag has handwritten US$25 price. One available.'
      },
      photoNote: {es:'Imagen de estudio ilustrativa, reconstruida con IA a partir de fotografías del bolso original. Se presenta erguido, con volumen natural, sobre fondo blanco. Las proporciones y el calce pueden variar respecto al producto físico. No se muestran fotografías con el fondo de una habitación.', en:'Illustrative AI-assisted studio image based on photographs of the actual bag. Shown upright with natural volume on white; proportions and shape may differ from the physical item. No room-background photographs are shown.'},
      images: productImages('bags/studio-v2', [['pink-beach.webp?v=20261203-studio-bags-1', 'Frente · foto de estudio', 'Front · studio view']])
     
    },
    {
      id: 'pink-holographic-tote', department: 'beauty', category: 'accessories', brand: "Victoria’s Secret PINK",
      name: {"es":"Bolso PINK holográfico iridiscente","en":"PINK Iridescent Holographic Tote"}, price: 22, priceUnit: noUnit, size: "",
      color: {"es":"Plateado holográfico multicolor","en":"Iridescent silver rainbow"}, quantity: 1,
      stock: {es:'1 disponible · precio negociable', en:'1 available · negotiable price'},
      description: {"es":"Bolso tote de superficie reflectante multicolor con letras grandes PINK plateadas, asas negras y base de esquinas recortadas. Se muestran el frente y reverso originales; no se ha confirmado el material de fabricación.","en":"Reflective multicolor tote with large silver PINK letters, black handles and chamfered lower corners. Actual front and reverse photographs shown; fabric composition unverified."},
      photoNote: {es:'Imagen de estudio ilustrativa, reconstruida con IA a partir de fotografías del bolso original. Se presenta erguido, con volumen natural, sobre fondo blanco. Las proporciones y el calce pueden variar respecto al producto físico. No se muestran fotografías con el fondo de una habitación.', en:'Illustrative AI-assisted studio image based on photographs of the actual bag. Shown upright with natural volume on white; proportions and shape may differ from the physical item. No room-background photographs are shown.'},
      images: productImages('bags/studio-v2', [['pink-holographic.webp?v=20261203-studio-bags-1', 'Frente · foto de estudio', 'Front · studio view']])
     
    },
    {
      id: 'aeropostale-aero87-navy-tote', department: 'beauty', category: 'accessories', brand: "Aéropostale",
      name: {"es":"Bolso azul marino AÉRO 87 POSTALE","en":"Navy AÉRO 87 POSTALE Tote"}, price: 25, priceUnit: noUnit, size: "",
      color: {"es":"Azul marino, crema y violeta","en":"Navy, cream and purple"}, quantity: 1,
      stock: {es:'1 disponible · precio: US$25', en:'1 available · price: US$25'},
      description: {"es":"Bolso tote azul marino Aéropostale con letras crema AÉRO POSTALE y números 87 morados aplicados al frente. Fotografía delantera original disponible; no se dispone de foto del reverso ni etiqueta interna.","en":"Navy Aéropostale tote with cream AÉRO POSTALE lettering and raised purple 87 numerals. Original front photo supplied; back and internal label not photographed."},
      photoNote: {es:'Imagen de estudio ilustrativa, reconstruida con IA a partir de fotografías del bolso original. Se presenta erguido, con volumen natural, sobre fondo blanco. Las proporciones y el calce pueden variar respecto al producto físico. No se muestran fotografías con el fondo de una habitación.', en:'Illustrative AI-assisted studio image based on photographs of the actual bag. Shown upright with natural volume on white; proportions and shape may differ from the physical item. No room-background photographs are shown.'},
      images: productImages('bags/studio-v2', [['aero-navy.webp?v=20261203-studio-bags-1', 'Frente · foto de estudio', 'Front · studio view']])
     
    },
    {
      id: 'croft-barrow-classic-fit-grey-trousers-36x32', department: 'men', category: 'trousers', brand: "Croft & Barrow",
      name: {"es":"Pantalón de vestir gris Classic Fit","en":"Gray Classic Fit Dress Trousers"}, price: 45, priceUnit: noUnit, size: "36×32",
      color: {"es":"Gris","en":"Gray"}, quantity: 1,
      stock: {es:'1 disponible', en:'1 available'},
      description: {"es":"Pantalón de vestir masculino Croft & Barrow Classic Fit talla 36×32, con pliegues frontales, trabillas, cierre delantero y bajos doblados. Conserva etiqueta colgante original. Fotografías del frente y las etiquetas; la espalda no fue documentada.","en":"Men's Croft & Barrow Classic Fit gray dress trousers, size 36×32, with front pleats, belt loops, front closure and turned-up hems. Original hang tag remains. Front and label photographs supplied; back was not documented."},
      photoNote: fabricPhotoNote,
      images: productImages('ghost-studio-dec03/croft-barrow-classic-fit-grey-trousers-36x32', [
        ['collage.webp?v=20261203-ghost-studio-4', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      id: 'covington-beige-ribbed-halfzip-sweater-m', department: 'men', category: 'sweaters', brand: "Covington",
      name: {"es":"Suéter beige acanalado con cierre medio","en":"Beige Ribbed Half-Zip Sweater"}, price: 35, priceUnit: noUnit, size: "M",
      color: {"es":"Beige tostado","en":"Tan beige"}, quantity: 1,
      stock: {es:'1 disponible', en:'1 available'},
      description: {"es":"Suéter masculino Covington talla M, de punto acanalado con franjas verticales en relieve, cuello alto con cierre medio y puños y bajo tejidos. Etiqueta interior indica fabricación en Bangladesh.","en":"Men's Covington size M tan ribbed sweater with vertical raised knit bands, stand collar with half zipper, ribbed cuffs and hem. Interior label states made in Bangladesh."},
      photoNote: fabricPhotoNote,
      images: productImages('ghost-studio-dec03/covington-beige-ribbed-halfzip-sweater-m', [
        ['collage.webp?v=20261203-ghost-studio-4', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      id: 'tricots-raphael-charcoal-sweater-m', department: 'men', category: 'sweaters', brand: "Tricots St Raphaël",
      name: {"es":"Suéter gris carbón de punto con líneas discretas","en":"Charcoal Knit Sweater with Subtle Lines"}, price: 35, priceUnit: noUnit, size: "M",
      color: {"es":"Gris carbón","en":"Charcoal"}, quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {"es":"Suéter masculino Tricots St Raphaël talla M, de manga larga y cuello redondo con ribetes acanalados. Presenta líneas tejidas discretas y puños y cintura ajustados. La etiqueta indica fabricación en China.","en":"Men's Tricots St Raphaël size M long-sleeve crewneck sweater with ribbed neckline, cuffs and hem, and subtle knitted lines. Label indicates made in China."},
      photoNote: fabricPhotoNote,
      images: productImages('ghost-studio-dec03/tricots-raphael-charcoal-sweater-m', [
        ['collage.webp?v=20261203-ghost-studio-4', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      id: 'dockers-colorblock-sweater-sc', department: 'men', category: 'sweaters', brand: "Dockers",
      name: {"es":"Suéter de bloques gris, vino y camel","en":"Gray Burgundy and Camel Colorblock Sweater"}, price: 35, priceUnit: noUnit, size: "S/C",
      color: {"es":"Gris, vino y camel","en":"Gray, burgundy and camel"}, quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {"es":"Suéter masculino Dockers con frente en bloques de gris, vino, marrón y camel, cuello redondo y mangas largas grises. Espalda gris lisa. La etiqueta indica talla S/C, composición 100 % acrílico y fabricación en China.","en":"Men's Dockers colorblock crewneck sweater, with gray, burgundy, brown and camel front panels and long gray sleeves. Plain gray back. Label reads S/C, 100% acrylic, made in China."},
      photoNote: fabricPhotoNote,
      images: productImages('ghost-studio-dec03/dockers-colorblock-sweater-sc', [
        ['collage.webp?v=20261203-ghost-studio-4', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      id: 'tunnel-homme-fleece-vest-xl', department: 'men', category: 'vests', brand: "TUNNEL homme",
      name: {"es":"Chaleco polar negro con cierre frontal","en":"Black Zip-Up Fleece Vest"}, price: 35, priceUnit: noUnit, size: "XL",
      color: {"es":"Negro","en":"Black"}, quantity: 1,
      stock: {es: '1 disponible', en: '1 available'},
      description: {"es":"Chaleco polar masculino TUNNEL homme talla XL, sin mangas, con cuello alto, cierre frontal completo, dos bolsillos delanteros verticales y cordón de ajuste en la parte inferior. Conserva etiqueta colgante; espalda lisa.","en":"Men's TUNNEL homme size XL sleeveless fleece vest, with stand collar, full-length zip, two vertical front pockets and adjustable drawcord at hem. Original hang tag attached; plain back."},
      photoNote: fabricPhotoNote,
      images: productImages('ghost-studio-dec03/tunnel-homme-fleece-vest-xl', [
        ['collage.webp?v=20261203-ghost-studio-4', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      id: 'vs-navy-boyshort-small', department: 'women', category: 'underwear', underwearStyle: 'plain',
      cut: {es: "Bóxer", en: "Boyshort"},
      brand: "Victoria’s Secret", name: {"es":"Panty tipo bóxer azul marino con bordado","en":"Navy Logo-Waistband Boyshort Underwear"},
      price: 13, priceUnit: {es:'c/u',en:'each'}, size: 'S/P',
      color: {"es":"Azul marino oscuro","en":"Dark navy"}, quantity: 1,
      stock: {es:'1 disponible · talla S/P',en:'1 available · size S/P'},
      description: {"es":"Panty tipo bóxer Victoria’s Secret de color azul marino oscuro, con pretina ancha y bordado cursivo azul turquesa «Victoria’s Secret». Etiqueta original talla S/P con etiqueta de cartón.","en":"Dark-navy Victoria’s Secret boyshort-cut underwear, with wide waistband and teal embroidered cursive Victoria’s Secret lettering. Original size S/P label and paper hangtag."},
      photoNote: {es:"Vistas de catálogo en estilo maniquí invisible, generadas con IA a partir de referencias del artículo. Todas las vistas y los detalles del collage son ilustrativos. La marca y la talla se basan en las referencias del artículo. El ajuste, la textura y los ángulos reconstruidos pueden diferir de la prenda física.",en:"AI-assisted ghost-mannequin-style catalog views based on item references. All views and collage details are illustrative. Brand and size are based on the item references. Fit, texture and reconstructed angles may differ from the physical garment."},
      images: productImages('ghost-studio-dec03/vs-navy-boyshort-small', [
        ['collage-no-price-dec03.png', 'Collage', 'Collage'],
        ['front.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      "id": "vs-purple-floral-lace-small",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "lace",
      "cut": {
        "es": "Hiphugger / Hipster",
        "en": "Hiphugger / Hipster"
      },
      "material": {
        "es": "Tejido de punto liso con pretina ancha de encaje floral; composición por confirmar",
        "en": "Smooth knit with wide floral-lace waistband; fiber content unconfirmed"
      },
      "brand": "Victoria’s Secret",
      "name": {
        "es": "Panty Hiphugger morado con pretina de encaje floral",
        "en": "Purple Floral-Lace Waistband Hiphugger"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Morado",
        "en": "Purple"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P/CH",
        "en": "1 available · size S/P/CH"
      },
      "description": {
        "es": "Panty Hiphugger/Hipster morado con pretina ancha de encaje floral festoneado alrededor de toda la cintura y las caderas. Cuerpo de punto liso, aberturas de pierna con ribetes lisos cosidos, sin encaje en las piernas, y espalda lisa. Etiqueta original S/P/CH (170/68A), hecho en Sri Lanka.",
        "en": "Purple Hiphugger/Hipster with a wide scalloped floral-lace waistband around the waist and hips. Smooth knit body, plain stitched leg bindings with no leg lace, and plain back. Original label S/P/CH (170/68A), made in Sri Lanka."
      },
      "photoNote": {
        "es": "Vistas de catálogo ilustrativas con maniquí invisible generadas con IA a partir de las fotos originales. El collage incluye un recorte de la etiqueta real. La ubicación del encaje está corregida; el ajuste, el perfil y las costuras reconstruidas son aproximados.",
        "en": "Illustrative AI-assisted ghost-mannequin catalog views based on original photos. The collage includes a crop of the actual label. Lace placement is corrected; fit, side profile and reconstructed seams are approximate."
      },
      "showCollageInGallery": true,
      "galleryViewCount": 4,
      "images": [
        {
          "src": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/collage.png",
          "full": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/collage.png",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/front.png",
          "full": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/front.png",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/back.png",
          "full": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/back.png",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/side.png",
          "full": "assets/products/underwear-dec12/vs-purple-floral-lace-small-corrected/side.png",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      id: 'pink-lilac-selfie-love-small', department: 'women', category: 'underwear', underwearStyle: 'print',
      cut: {es: "Hipster", en: "Hipster"},
      brand: "Victoria’s Secret PINK", name: {"es":"Panty hipster rosa lila PINK «selfie love» de borde festoneado","en":"PINK Pink-Lilac Selfie Love Scalloped Hipster"},
      price: 13, priceUnit: {es:'c/u',en:'each'}, size: 'S/P/CH',
      color: {"es":"Rosa lila claro","en":"Light pink-lilac"}, quantity: 1,
      stock: {es:'1 disponible · talla S/P/CH',en:'1 available · size S/P/CH'},
      description: {"es":"Panty hipster PINK de Victoria’s Secret en rosa lila claro, con estampado blanco «selfie love» y corazón atravesado por una flecha sobre la abertura de la pierna izquierda, en la parte delantera. Bordes festoneados, costura central posterior y etiqueta interior talla S/P/CH (170/68A).","en":"Light pink-lilac Victoria’s Secret PINK hipster underwear with white «selfie love» text and an arrow-through-heart graphic on the front above the wearer’s left leg opening. Scalloped leg edges, center-back seam and interior size S/P/CH (170/68A) marking."},
      photoNote: {es:"Vistas de catálogo en estilo maniquí invisible, generadas con IA a partir de referencias del artículo. Todas las vistas y los detalles del collage son ilustrativos. La marca y la talla se basan en las referencias del artículo. El ajuste, la textura y los ángulos reconstruidos pueden diferir de la prenda física.",en:"AI-assisted ghost-mannequin-style catalog views based on item references. All views and collage details are illustrative. Brand and size are based on the item references. Fit, texture and reconstructed angles may differ from the physical garment."},
      images: productImages('ghost-studio-dec03/pink-lilac-selfie-love-small', [
        ['collage-selfie-love-v2.webp', 'Collage', 'Collage'],
        ['front-selfie-love-v2.webp', 'Frente ilustrativo', 'Illustrative front'],
        ['back-selfie-love-v2.webp', 'Espalda ilustrativa', 'Illustrative back'],
        ['side-selfie-love-v2.webp', 'Lateral ilustrativo', 'Illustrative side']
      ])
    },
    {
      "id": "pink-silver-dots-small",
      "cut": {"es": "Cheekster", "en": "Cheekster"},
      "department": "women",
      "category": "underwear",
      "underwearStyle": "print",
      "brand": "Victoria’s Secret PINK",
      "name": {
        "es": "Panty rosa claro con puntos brillantes",
        "en": "Light Pink Silver-Dot Cheekster"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Rosa claro con puntos plateados",
        "en": "Light pink with silver dots"
      },
      "quantity": 1,
      "stock": {
        "es": "Nuevo · 1 disponible",
        "en": "New · 1 available"
      },
      "description": {
        "es": "Panty cheekster PINK de Victoria’s Secret en rosa claro, con pequeños puntos plateados brillantes, bordes festoneados y costura central posterior. Etiqueta S/P/CH (170/68A).",
        "en": "Light-pink PINK by Victoria’s Secret cheekster with small sparkling silver dots, scalloped edges and center-back seam. Size S/P/CH (170/68A)."
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de las fotos de la prenda. La forma, la distribución de los detalles, el ajuste y la vista lateral son ilustrativos. La marca y la talla se verificaron en las fotos originales.",
        "en": "AI-generated ghost-mannequin catalog views based on photographs of the actual garment. Shape, detail placement, fit and side view are illustrative. Brand and size were checked against the original label photographs."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-new/pink-silver-dots-small/collage-no-price-dec03.png",
          "full": "assets/products/underwear-dec03-new/pink-silver-dots-small/collage-no-price-dec03.png",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-silver-dots-small/front.webp",
          "full": "assets/products/underwear-dec03-new/pink-silver-dots-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-silver-dots-small/back.webp",
          "full": "assets/products/underwear-dec03-new/pink-silver-dots-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-silver-dots-small/side.webp",
          "full": "assets/products/underwear-dec03-new/pink-silver-dots-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-blue-metallic-stars-medium",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "print",
      "brand": "Victoria’s Secret PINK",
      "name": {
        "es": "Panty azul con estrellas metálicas",
        "en": "Blue Metallic-Star Underwear"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "M",
      "color": {
        "es": "Azul con estrellas doradas y plateadas",
        "en": "Blue with gold and silver stars"
      },
      "quantity": 0,
      "status": "sold",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "description": {
        "es": "Panty PINK de Victoria’s Secret azul con estrellas metálicas doradas y plateadas de varios tamaños, bordes ondulados y costura posterior central. Etiqueta M (170/72A).",
        "en": "Blue PINK by Victoria’s Secret underwear with gold and silver metallic stars in varied sizes, scalloped edges and a center-back seam. Size M (170/72A)."
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de las fotos de la prenda. La forma, la distribución de los detalles, el ajuste y la vista lateral son ilustrativos. La marca y la talla se verificaron en las fotos originales.",
        "en": "AI-generated ghost-mannequin catalog views based on photographs of the actual garment. Shape, detail placement, fit and side view are illustrative. Brand and size were checked against the original label photographs."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/collage-no-price-dec03.png",
          "full": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/collage-no-price-dec03.png",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/front.webp",
          "full": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/back.webp",
          "full": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/side.webp",
          "full": "assets/products/underwear-dec03-new/pink-blue-metallic-stars-medium/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-gray-lilac-lace-medium",
      "cut": {"es": "Cheekster", "en": "Cheekster"},
      "material": {"es": "Paneles delanteros de encaje floral", "en": "Floral lace front panels"},
      "department": "women",
      "category": "underwear",
      "underwearStyle": "lace",
      "brand": "Victoria’s Secret PINK",
      "name": {
        "es": "Panty gris jaspeado con encaje lila",
        "en": "Heather Gray Cheekster with Lilac Lace"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "M",
      "color": {
        "es": "Gris jaspeado y lila claro",
        "en": "Heather gray and pale lilac"
      },
      "quantity": 0,
      "status": "sold",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "description": {
        "es": "Panty cheekster PINK de Victoria’s Secret de tejido gris jaspeado, paneles laterales delanteros de encaje floral lila claro, pequeño emblema blanco de perro y espalda gris lisa con costura central. Etiqueta M (170/72A).",
        "en": "Heather-gray PINK by Victoria’s Secret cheekster with pale-lilac floral lace panels at the front sides, small white dog emblem and plain heather-gray back with center seam. Size M (170/72A)."
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de las fotos de la prenda. La forma, la distribución de los detalles, el ajuste y la vista lateral son ilustrativos. La marca y la talla se verificaron en las fotos originales.",
        "en": "AI-generated ghost-mannequin catalog views based on photographs of the actual garment. Shape, detail placement, fit and side view are illustrative. Brand and size were checked against the original label photographs."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/collage-no-price-dec03.png",
          "full": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/collage-no-price-dec03.png",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/front.webp",
          "full": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/back.webp",
          "full": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/side.webp",
          "full": "assets/products/underwear-dec03-new/pink-gray-lilac-lace-medium/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "vs-raspberry-shortie-medium",
      "cut": {"es": "Shortie", "en": "Shortie"},
      "material": {"es": "Cuerpo: 57 % algodón, 38 % modal y 5 % elastano", "en": "Body: 57% cotton, 38% modal, 5% elastane"},
      "brand": "Victoria’s Secret",
      "underwearStyle": "plain",
      "name": {
        "es": "Shortie rojo frambuesa con logo en la cintura",
        "en": "Raspberry Logo-Waistband Shortie"
      },
      "size": "M",
      "color": {
        "es": "Rojo frambuesa",
        "en": "Raspberry red"
      },
      "description": {
        "es": "Panty tipo shortie de Victoria’s Secret en rojo frambuesa, con piernas cortas, pretina elástica ancha y logotipo cursivo repetido en rosa claro. Tejido del cuerpo: 57% algodón, 38% modal y 5% elastano. Etiqueta M (170/72A).",
        "en": "Raspberry-red Victoria’s Secret shortie with short legs, a wide elastic waistband and repeating pale-pink script logo. Body fabric: 57% cotton, 38% modal and 5% elastane. Size M (170/72A)."
      },
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla M",
        "en": "1 available · size M"
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de las fotos de la prenda. Las proporciones, textura, forma y vista lateral son ilustrativas. Marca y talla verificadas en las etiquetas originales.",
        "en": "AI-generated ghost-mannequin catalog views based on the original garment photographs. Proportions, texture, shape and side view are illustrative. Brand and size verified from original labels."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/collage.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/front.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/back.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/side.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-raspberry-shortie-medium/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "vs-mauve-floral-lace-small",
      "material": {"es": "Panel central de punto liso con ribetes de encaje floral", "en": "Smooth knit center panel with floral lace trim"},
      "brand": "Victoria’s Secret",
      "underwearStyle": "lace",
      "name": {
        "es": "Panty malva con encaje floral",
        "en": "Mauve Floral-Lace Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Malva apagado",
        "en": "Dusty mauve"
      },
      "description": {
        "es": "Panty Victoria’s Secret de color malva, con banda de encaje floral en la cintura y encaje festoneado en las aberturas de las piernas. Panel central de tejido liso y costura central posterior. Etiqueta original talla S/P, estilo 11150609, color 17P6.",
        "en": "Dusty-mauve Victoria’s Secret panty with a floral lace waistband and scalloped lace at the leg openings, a smooth-knit center panel and center-back seam. Original size S/P label, style 11150609, color 17P6."
      },
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de las fotos de la prenda. Las proporciones, textura, forma y vista lateral son ilustrativas. Marca y talla verificadas en las etiquetas originales.",
        "en": "AI-generated ghost-mannequin catalog views based on the original garment photographs. Proportions, texture, shape and side view are illustrative. Brand and size verified from original labels."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/collage.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/front.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/back.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/side.webp",
          "full": "assets/products/underwear-dec03-batch2/vs-mauve-floral-lace-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-powder-blue-lace-hipster-small",
      "cut": {"es": "Hipster", "en": "Hipster"},
      "material": {"es": "Paneles delanteros de encaje floral", "en": "Floral lace front panels"},
      "brand": "Victoria’s Secret PINK",
      "underwearStyle": "lace",
      "name": {
        "es": "Panty hipster azul celeste con paneles de encaje",
        "en": "PINK Powder-Blue Lace-Panel Hipster"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Azul celeste",
        "en": "Powder blue"
      },
      "description": {
        "es": "Panty hipster PINK de Victoria’s Secret en azul celeste, con dos paneles verticales delanteros de encaje floral con motivo de rosas. Pequeño logo blanco de perro en la cadera izquierda, espalda lisa y costura central posterior. Etiqueta S/P/CH (170/68A).",
        "en": "Powder-blue Victoria’s Secret PINK hipster with two vertical front floral lace panels featuring a rose motif, a small white dog logo at the wearer's left hip, and a smooth back with center seam. Size S/P/CH (170/68A)."
      },
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de las fotos de la prenda. Las proporciones, textura, forma y vista lateral son ilustrativas. Marca y talla verificadas en las etiquetas originales.",
        "en": "AI-generated ghost-mannequin catalog views based on the original garment photographs. Proportions, texture, shape and side view are illustrative. Brand and size verified from original labels."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/collage.webp",
          "full": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/front.webp",
          "full": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/back.webp",
          "full": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/side.webp",
          "full": "assets/products/underwear-dec03-batch2/pink-powder-blue-lace-hipster-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-blush-dog-cheekster-small",
      "cut": {"es": "Cheekster", "en": "Cheekster"},
      "underwearStyle": "plain",
      "name": {
        "es": "Panty cheekster rosa pálido con logo blanco",
        "en": "PINK Pale Blush Dog-Logo Cheekster"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Rosa pálido",
        "en": "Pale blush pink"
      },
      "description": {
        "es": "Panty cheekster PINK de Victoria’s Secret en rosa muy claro, con bordes de corte limpio, pequeño logo blanco de perro en la cadera izquierda delantera y costura central posterior. Etiqueta original S/P/CH (170/68A).",
        "en": "Very pale blush-pink PINK by Victoria’s Secret cheekster with clean-cut edges, a small white dog emblem on the wearer’s front left hip and a center-back seam. Original size S/P/CH (170/68A) label."
      },
      "photoNote": {
        "es": "Vistas de catálogo generadas con IA en estilo maniquí invisible a partir de fotos de la prenda. La forma, el ajuste, la textura y la vista lateral son ilustrativos. Marca y talla verificadas en las etiquetas originales.",
        "en": "AI-generated ghost-mannequin-style catalog views based on original garment photographs. Shape, fit, texture and side view are illustrative. Brand and size verified from the original labels."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P/CH",
        "en": "1 available · size S/P/CH"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/collage-ghost-v2.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/collage-ghost-v2.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/front-ghost-v2.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/front-ghost-v2.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/back-ghost-v2.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/back-ghost-v2.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/side-ghost-v2.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-blush-dog-cheekster-small/side-ghost-v2.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-cocoa-gold-stars-lace-small",
      "material": {"es": "Pretina de encaje", "en": "Lace waistband"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty café con encaje PINK y estrellas doradas",
        "en": "PINK Cocoa Lace-Waistband Panty with Gold Stars"
      },
      "size": "S/P",
      "color": {
        "es": "Café cacao y rosa pálido",
        "en": "Cocoa brown and pale pink"
      },
      "description": {
        "es": "Panty PINK de Victoria’s Secret en café cacao, con pretina ancha de encaje rosa pálido de letras PINK en diagonal y pequeñas estrellas doradas brillantes en el frente. Espalda sin estrellas, con pequeña etiqueta PINK centrada en la cintura. Etiqueta original talla S/P.",
        "en": "Cocoa-brown PINK by Victoria’s Secret panty with a wide pale-pink lace waistband featuring diagonal PINK lettering and small sparkling gold stars on the front. No stars on the back, with a small PINK tab centered on the waistband. Original size S/P label."
      },
      "photoNote": {
        "es": "Vistas de catálogo generadas con IA en estilo maniquí invisible a partir de fotos de la prenda. La forma, el ajuste, la textura y la vista lateral son ilustrativos. Marca y talla verificadas en las etiquetas originales. En la prenda real, la pequeña etiqueta PINK está centrada en la parte posterior de la pretina; su posición en el collage es aproximada.",
        "en": "AI-generated ghost-mannequin-style catalog views based on original garment photographs. Shape, fit, texture and side view are illustrative. Brand and size verified from the original labels. On the actual garment, the small PINK tab is centered on the back waistband; its position in the collage is approximate."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P",
        "en": "1 available · size S/P"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/collage.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/front.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/back.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/side.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-cocoa-gold-stars-lace-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-pastel-tie-dye-lace-small",
      "material": {"es": "Pretina de encaje", "en": "Lace waistband"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty tie-dye pastel con encaje PINK",
        "en": "PINK Pastel Tie-Dye Lace-Waistband Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Lila pastel, crema y rosa suave",
        "en": "Pastel lilac, cream and soft pink"
      },
      "description": {
        "es": "Panty PINK de Victoria’s Secret con estampado tie-dye en tonos lila pastel, crema y rosa suave. Pretina ancha de encaje con letras PINK diagonales, sin estrellas, y pequeña etiqueta PINK centrada en la parte posterior de la cintura. Etiqueta original talla S/P.",
        "en": "PINK by Victoria’s Secret panty with a pastel lilac, cream and soft-pink tie-dye pattern. Wide lace waistband with diagonal PINK lettering, no stars, and a small PINK tab centered on the back waistband. Original size S/P label."
      },
      "photoNote": {
        "es": "Vistas de catálogo generadas con IA en estilo maniquí invisible a partir de fotos de la prenda. La forma, el ajuste, la textura y la vista lateral son ilustrativos. Marca y talla verificadas en las etiquetas originales. En la prenda real, la pequeña etiqueta PINK está centrada en la parte posterior de la pretina; su posición en el collage es aproximada.",
        "en": "AI-generated ghost-mannequin-style catalog views based on original garment photographs. Shape, fit, texture and side view are illustrative. Brand and size verified from the original labels. On the actual garment, the small PINK tab is centered on the back waistband; its position in the collage is approximate."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P",
        "en": "1 available · size S/P"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/collage.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/front.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/back.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/side.webp",
          "full": "assets/products/underwear-dec03-batch3/pink-pastel-tie-dye-lace-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-red-love-pink-lace-small",
      "material": {"es": "Pretina de encaje floral y ribetes de encaje en las piernas", "en": "Floral lace waistband and lace leg trim"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty rojo Love Pink con encaje",
        "en": "PINK Red Love Pink Lace Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Rojo intenso y plateado",
        "en": "Bright red and silver"
      },
      "description": {
        "es": "Panty PINK de Victoria’s Secret en rojo intenso con pretina ancha y bordes de encaje floral. Estampado cursivo plateado brillante «love pink» en la parte posterior, con pequeña etiqueta PINK centrada en la cintura. Talla S/P según la etiqueta original.",
        "en": "Bright-red Victoria’s Secret PINK panty with a wide floral-lace waistband and lace-trimmed leg openings. Sparkling silver cursive “love pink” graphic across the back, with a small centered PINK waistband tab. Original label size S/P."
      },
      "photoNote": {
        "es": "Vistas de catálogo generadas con IA en estilo maniquí invisible a partir de fotos de la prenda. La forma, el ajuste, la textura, los detalles del encaje y la vista lateral son ilustrativos. Marca y talla verificadas en las etiquetas originales.",
        "en": "AI-generated ghost-mannequin-style catalog views based on original garment photographs. Shape, fit, texture, lace details and side view are illustrative. Brand and size verified from the original labels."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P",
        "en": "1 available · size S/P"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/collage.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/front.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/back.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/side.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-love-pink-lace-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-zebra-bow-lace-small",
      "material": {"es": "Frente de punto y espalda de encaje floral", "en": "Knit front and floral lace back"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty rosa cebra con encaje y lazos",
        "en": "PINK Pink Zebra-Print Lace Bow Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Rosa y blanco crema",
        "en": "Pink and creamy white"
      },
      "description": {
        "es": "Panty de tejido de punto con estampado de cebra rosa y crema, tiras elásticas finas y lazos rosas. Espalda amplia de encaje floral con borde ondulado y costura central; no es una tanga de hilo. Talla S/P. Composición de fibras no confirmada.",
        "en": "Knit panty with pink and cream zebra print, thin elastic straps and pink bows. Broad scalloped floral lace back with center seam; not a string thong. Size S/P. Fiber composition unconfirmed."
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotos originales. El encaje posterior es amplio; no es una tanga de hilo. La forma, las tiras, el ajuste y el encaje son aproximados. Marca y talla verificadas.",
        "en": "AI-generated catalog visualizations based on original photographs. The back has broad lace coverage; it is not a string thong. Shape, straps, fit and lace are approximate. Brand and size verified."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/collage-details.webp",
          "full": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/collage-details.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/front.webp",
          "full": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/back.webp",
          "full": "assets/products/underwear-dec04-review/pink-zebra-bow-lace-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        }
      ]
    },
    {
      "id": "pink-red-dog-lace-cheekster-small",
      "cut": {"es": "Cheekster", "en": "Cheekster"},
      "material": {"es": "Paneles delanteros de encaje floral", "en": "Floral lace front panels"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty cheekster rojo con encaje lateral",
        "en": "PINK Red Lace-Side Cheekster"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Rojo brillante",
        "en": "Bright red"
      },
      "description": {
        "es": "Panty cheekster PINK de Victoria’s Secret en rojo brillante, con paneles de encaje floral en las caderas delanteras y pequeño logo blanco de perro junto al panel izquierdo. Espalda lisa con costura central. Talla S/P/CH (170/68A) según la etiqueta original.",
        "en": "Bright-red Victoria’s Secret PINK cheekster with floral lace panels at the front hips and a small white dog emblem beside the wearer’s left panel. Smooth back with a center seam. Original label size S/P/CH (170/68A)."
      },
      "photoNote": {
        "es": "Vistas de catálogo generadas con IA en estilo maniquí invisible a partir de fotos de la prenda. La forma, el ajuste, la textura, los detalles del encaje y la vista lateral son ilustrativos. Marca y talla verificadas en las etiquetas originales. El dibujo floral de los paneles laterales y el acabado de la cintura en el collage son aproximados.",
        "en": "AI-generated ghost-mannequin-style catalog views based on original garment photographs. Shape, fit, texture, lace details and side view are illustrative. Brand and size verified from the original labels. The floral motif of the side panels and waistband finish in the collage are approximate."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P/CH",
        "en": "1 available · size S/P/CH"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/collage.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/front.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/back.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/side.webp",
          "full": "assets/products/underwear-dec03-batch4/pink-red-dog-lace-cheekster-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-purple-love-pink-thong-small",
      "cut": {"es": "Tanga de tiro extra bajo", "en": "Extra-low-rise thong"},
      "material": {"es": "Frente de punto y espalda de encaje floral", "en": "Knit front and floral lace back"},
      "underwearStyle": "lace",
      "name": {
        "es": "Tanga morada Love Pink con encaje",
        "en": "PINK Purple Love Pink Lace Thong"
      },
      "size": "S/P",
      "color": {
        "es": "Morado intenso y dorado",
        "en": "Deep purple and gold"
      },
      "description": {
        "es": "Tanga de tiro extra bajo (Extra Low Rise Thong) con panel delantero de tejido de punto liso, estampado dorado brillante LOVE PINK y pretina elástica. Encaje floral semitransparente de borde ondulado, con mayor extensión en la parte posterior y una tira central estrecha. Refuerzo interior en contraste. La composición exacta de las fibras no está confirmada. Talla S/P según la etiqueta original.",
        "en": "Extra-low-rise thong with a smooth knit front, sparkling gold LOVE PINK lettering and an elastic waistband. Sheer scalloped floral lace extends farther at the back, with a narrow center strap. Contrasting interior lining. Exact fiber composition is unconfirmed. Original label size S/P."
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotos originales. El ajuste, los detalles del encaje y la forma son ilustrativos. Marca, talla y corte verificados en las etiquetas originales.",
        "en": "AI-generated catalog visualizations based on original photographs. Fit, lace details and shape are illustrative. Brand, size and cut verified from original labels."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "images": [
        {
          "src": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/collage-details.webp",
          "full": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/collage-details.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/front.webp",
          "full": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/back.webp",
          "full": "assets/products/underwear-approved-thongs/pink-purple-love-pink-thong-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        }
      ]
    },
    {
      "id": "pink-coral-too-much-fun-thong-small",
      "cut": {"es": "Tanga V-string", "en": "V-string"},
      "material": {"es": "Frente de punto y espalda de encaje floral", "en": "Knit front and floral lace back"},
      "underwearStyle": "lace",
      "name": {
        "es": "Tanga coral Too Much Fun con encaje",
        "en": "PINK Coral Too Much Fun Lace V-String"
      },
      "size": "S/P",
      "color": {
        "es": "Coral intenso, crema y dorado",
        "en": "Bright coral, cream and gold"
      },
      "description": {
        "es": "Tanga tipo V-string con espalda de encaje (Lace Back V-String). Panel delantero de tejido de punto liso en coral, tiras elásticas laterales finas y bordes con remate delicado. Estampado TOO MUCH en tono claro y FUN en dorado brillante. Encaje floral semitransparente en la parte posterior y tira central estrecha. Refuerzo interior en contraste. La composición exacta de las fibras no está confirmada. Talla S/P según la etiqueta original.",
        "en": "Lace-back V-string with a smooth coral knit front, thin elastic side straps and delicate edge trim. Light-colored TOO MUCH lettering with sparkling gold FUN. Sheer floral lace back and narrow center strap. Contrasting interior lining. Exact fiber composition is unconfirmed. Original label size S/P."
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotos originales. El ajuste, los detalles del encaje y la forma son ilustrativos. Marca, talla y corte verificados en las etiquetas originales.",
        "en": "AI-generated catalog visualizations based on original photographs. Fit, lace details and shape are illustrative. Brand, size and cut verified from original labels."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P",
        "en": "1 available · size S/P"
      },
      "images": [
        {
          "src": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/collage-details.webp",
          "full": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/collage-details.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/front.webp",
          "full": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/back.webp",
          "full": "assets/products/underwear-approved-thongs/pink-coral-too-much-fun-thong-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        }
      ]
    },
    {
      "id": "pink-multicolor-lace-vstring-small",
      "sizeDisplay": {"es": "S/P · por confirmar", "en": "S/P · to confirm"},
      "cut": {"es": "Tanga V-string", "en": "V-string"},
      "material": {"es": "Frente de punto y espalda de encaje floral", "en": "Knit front and floral lace back"},
      "underwearStyle": "lace",
      "name": {
        "es": "Tanga multicolor con encaje rosa",
        "en": "Multicolor Lace V-String"
      },
      "size": "S/P",
      "color": {
        "es": "Rosa, verde, morado y crema",
        "en": "Pink, green, purple and cream"
      },
      "description": {
        "es": "Panel delantero de tejido de punto con estampado multicolor de rayas irregulares, aplicaciones de encaje rosa en las esquinas y tiras elásticas laterales finas. Espalda con panel de encaje floral rosa y una tira central estrecha; pequeño remate estampado en la entrepierna. Talla S/P aparente; etiqueta tenue, por confirmar. Composición exacta de fibras no confirmada.",
        "en": "Knit front with irregular multicolor stripes, pink lace corner accents and thin elastic side straps. Floral lace back with a narrow center strap and a small printed gusset section. Apparent S/P size; faint label requires confirmation. Exact fiber composition unconfirmed."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P por confirmar",
        "en": "1 available · S/P size to confirm"
      },
      "photoNote": {
        "es": "Vistas individuales ilustrativas generadas con IA. La espalda es la versión seleccionada por el propietario; muestra el panel delantero interior detrás del encaje y de la tira central. El collage utiliza esa misma espalda ilustrativa aprobada. Talla S/P aparente, pendiente de confirmación.",
        "en": "AI-generated illustrative individual views. The rear is the owner-selected version, showing the interior front panel behind the lace and center strap. The collage uses that same approved illustrative rear. Apparent S/P size, pending confirmation."
      },
      "sizeVerification": "pending",
      "images": [
        {
          "src": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/collage-owner-rear-v4.svg",
          "full": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/collage-owner-rear-v4.svg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/front-construction-fix.jpg",
          "full": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/front-construction-fix.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/back-owner-approved-v3.png",
          "full": "assets/products/underwear-dec04-review/pink-multicolor-lace-vstring-small/back-owner-approved-v3.png",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        }
      ]
    },
    {
      "id": "pink-turquoise-rhinestone-vstring-small",
      "cut": {"es": "Tanga V-string de tiro extra bajo", "en": "Extra-low-rise V-string"},
      "material": {"es": "Frente de punto y espalda de encaje floral", "en": "Knit front and floral lace back"},
      "underwearStyle": "lace",
      "name": {
        "es": "Tanga turquesa con encaje y pedrería",
        "en": "Turquoise Rhinestone Lace V-String"
      },
      "size": "S/P",
      "color": {
        "es": "Turquesa",
        "en": "Turquoise"
      },
      "description": {
        "es": "Tanga de tiro extra bajo tipo V-string. Panel delantero de punto liso turquesa con pequeños adornos brillantes dispersos, aplicaciones de encaje floral a los lados y tiras elásticas. Espalda de encaje con costura central y una tira estrecha. Talla S/P según etiqueta original. Fabricada en India. Composición exacta de fibras no confirmada.",
        "en": "Extra-low-rise V-string. Smooth turquoise knit front with scattered small sparkling embellishments, floral lace accents and elastic side straps. Lace back with center seam and narrow strap. Original label size S/P. Made in India. Exact fiber composition unconfirmed."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA. La espalda muestra el panel delantero interior detrás del encaje y de la tira central. La forma, el encaje y la cantidad y ubicación de los adornos brillantes son aproximados.",
        "en": "AI-generated catalog visualizations. The rear shows the interior front panel behind the lace and center strap. Shape, lace, and number and placement of sparkling embellishments are approximate."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/collage-construction-fix.jpg",
          "full": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/collage-construction-fix.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/front-construction-fix.jpg",
          "full": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/front-construction-fix.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/back-construction-fix.jpg",
          "full": "assets/products/underwear-dec04-review/pink-turquoise-rhinestone-vstring-small/back-construction-fix.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        }
      ]
    },
    {
      "id": "pink-peach-floral-lace-thong-small",
      "cut": {"es": "Tanga de tiro extra bajo", "en": "Extra-low-rise thong"},
      "material": {"es": "Punto liso con pretina de encaje floral", "en": "Smooth knit with floral lace waistband"},
      "underwearStyle": "lace",
      "name": {
        "es": "Tanga durazno con encaje floral",
        "en": "Peach Floral Lace Thong"
      },
      "size": "S/P",
      "color": {
        "es": "Durazno y crema",
        "en": "Peach and cream"
      },
      "description": {
        "es": "Tanga de tiro extra bajo con panel delantero de punto liso durazno y pretina ancha de encaje floral semitransparente con detalles claros. Pretina de encaje continua en la espalda, con pequeña etiqueta PINK vertical y tira central estrecha que comienza debajo del encaje. Desde atrás se aprecia también el panel delantero a ambos lados de la tira central. Talla S/P según etiqueta original. Fabricada en India. Composición exacta de fibras no confirmada.",
        "en": "Extra-low-rise thong with smooth peach knit front and wide sheer floral lace waistband with pale accents. Continuous lace waistband at the back, with a small vertical PINK tab and narrow center strap beginning beneath the lace. From the back, the front panel is also visible on both sides of the central strap. Original label size S/P. Made in India. Exact fiber composition unconfirmed."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA. La forma, el ajuste y los detalles del encaje son aproximados. La vista trasera muestra el panel delantero interior visible a ambos lados de la tira central.",
        "en": "AI-generated catalog visualizations. Shape, fit and lace details are approximate. The illustrative rear shows the interior front panel on both sides of the center strap."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/collage-lace-vertical-v2.jpg",
          "full": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/collage-lace-vertical-v2.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/front-construction-fix.jpg",
          "full": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/front-construction-fix.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/back-lace-vertical-v2.jpg",
          "full": "assets/products/underwear-dec04-review/pink-peach-floral-lace-thong-small/back-lace-vertical-v2.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        }
      ]
    },
    {
      "id": "pink-lilac-white-striped-boyshort-small",
      "cut": {"es": "Panty clásico", "en": "Brief"},
      "material": {"es": "Tejido de punto", "en": "Knit fabric"},
      "underwearStyle": "print",
      "name": {
        "es": "Panty a rayas lila y blanco",
        "en": "Lilac and White Striped Brief"
      },
      "size": "S/P",
      "color": {
        "es": "Lila y blanco crema",
        "en": "Lilac and creamy white"
      },
      "description": {
        "es": "Panty de corte clásico de tejido de punto, con frente liso lila, pequeño emblema de perro dorado y espalda con rayas horizontales anchas lila y blanco crema. Bordes elásticos a tono, aberturas curvas para las piernas y cobertura posterior amplia, sin perneras de bóxer. Talla S/P según etiqueta original. Composición de fibras no confirmada.",
        "en": "Classic-cut knit brief with solid lilac front, small gold dog emblem and broad horizontal lilac and creamy-white stripes on the back. Matching elastic edging, curved leg openings and broad rear coverage, without boyshort legs. Original label size S/P. Fiber composition unconfirmed."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA. Ajuste y forma ilustrativos.",
        "en": "AI-generated catalog visualizations. Shape and fit illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/collage-details.webp",
          "full": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/collage-details.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/front-brief-corrected.png",
          "full": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/front-brief-corrected.png",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/back-brief-corrected.png",
          "full": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/back-brief-corrected.png",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/side-brief-corrected.png",
          "full": "assets/products/underwear-dec04-review/pink-lilac-white-striped-boyshort-small/side-brief-corrected.png",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-green-gimme-more-boyshort-xs",
      "cut": {"es": "Bóxer de tiro bajo", "en": "Low-rise boyshort"},
      "material": {"es": "Tejido de punto", "en": "Knit fabric"},
      "underwearStyle": "print",
      "name": {
        "es": "Panty bóxer verde «Gimme More»",
        "en": "Green Gimme More Boyshort"
      },
      "size": "XS/TP",
      "color": {
        "es": "Verde y rosa",
        "en": "Green and pink"
      },
      "description": {
        "es": "Panty tipo bóxer de tiro bajo, tejido de punto verde, estampado iridiscente GIMME MORE en el frente y dos pequeños moños rosas sobre zonas fruncidas cerca de las aberturas de las piernas. Espalda verde lisa con costura central y pequeña etiqueta PINK vertical. Talla XS/TP según etiqueta original. Fabricado en Sri Lanka. Composición exacta no confirmada.",
        "en": "Low-rise green knit boyshort with iridescent GIMME MORE lettering on the front and two small pink bows over gathered areas near the leg openings. Plain green back with center seam and small vertical PINK tab. Original label size XS/TP. Made in Sri Lanka. Exact fiber composition unconfirmed."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Visualizaciones ilustrativas de catálogo con IA; detalles de fotografías originales en el collage. Ajuste, perfil y distribución exacta del estampado o encaje son aproximados.",
        "en": "Illustrative AI catalog views; collage details from original photographs. Fit, profile and exact print or lace placement are approximate."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/collage.jpg",
          "full": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/front.jpg",
          "full": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/front.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/back.jpg",
          "full": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/back.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/side.jpg",
          "full": "assets/products/underwear-dec04-new/pink-green-gimme-more-boyshort-xs/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-orange-heather-lace-back-small",
      "material": {"es": "Frente de punto y espalda de encaje floral", "en": "Knit front and floral lace back"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty naranja jaspeado con espalda de encaje",
        "en": "Orange Heathered Lace-Back Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Naranja",
        "en": "Orange"
      },
      "description": {
        "es": "Panty de tejido de punto naranja jaspeado en el frente y espalda de encaje floral semitransparente con costura central y bordes festoneados. Pequeña etiqueta PINK en la cintura posterior. Talla S/P según etiqueta original. Composición exacta no confirmada.",
        "en": "Panty with orange heathered knit front and sheer floral lace back with center seam and scalloped edges. Small PINK tab at the rear waist. Original label size S/P. Exact fiber composition unconfirmed."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones ilustrativas de catálogo con IA; detalles de fotografías originales en el collage. Ajuste, perfil y distribución exacta del estampado o encaje son aproximados.",
        "en": "Illustrative AI catalog views; collage details from original photographs. Fit, profile and exact print or lace placement are approximate."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/collage.jpg",
          "full": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/front.jpg",
          "full": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/front.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/back.jpg",
          "full": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/back.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/side.jpg",
          "full": "assets/products/underwear-dec04-new/pink-orange-heather-lace-back-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-black-white-tiedye-hipster-small",
      "cut": {"es": "Hipster", "en": "Hipster"},
      "material": {"es": "Cuerpo: 90 % poliamida", "en": "Body: 90% polyamide"},
      "underwearStyle": "print",
      "name": {
        "es": "Panty hipster tie-dye blanco y negro",
        "en": "Black and White Tie-Dye Hipster"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Blanco y negro",
        "en": "White and black"
      },
      "description": {
        "es": "Panty de corte hipster con estampado irregular tie-dye blanco y negro, pequeño logo PINK blanco en un extremo de la cintura estampada, y costuras oscuras en las aberturas curvas de las piernas. Talla S/P/CH (170/68A), según etiqueta interior impresa. Cuerpo de 90% poliamida según etiqueta; fabricado en China.",
        "en": "Hipster panty with irregular black-and-white tie-dye print, small white PINK logo near one end of the patterned waistband, and dark stitching along curved leg openings. Printed interior label size S/P/CH (170/68A). Body 90% polyamide per label; made in China."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Visualizaciones ilustrativas de catálogo con IA; detalles de fotografías originales en el collage. Ajuste, perfil y distribución exacta del estampado o encaje son aproximados.",
        "en": "Illustrative AI catalog views; collage details from original photographs. Fit, profile and exact print or lace placement are approximate."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/collage.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/front.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/front.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/back.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/back.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/side.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-white-tiedye-hipster-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-terracotta-hipster-small",
      "cut": {"es": "Hipster", "en": "Hipster"},
      "material": {"es": "Cuerpo: 74 % poliamida", "en": "Body: 74% polyamide"},
      "underwearStyle": "plain",
      "name": {
        "es": "Panty hipster terracota",
        "en": "Terracotta Hipster Panty"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Terracota",
        "en": "Terracotta"
      },
      "description": {
        "es": "Panty hipster PINK en tono terracota, de tejido liso con bordes de acabado plano, pequeño emblema claro de perro en el frente y costura central posterior. Talla S/P/CH (170/68A) según etiqueta interior impresa; fabricado en Sri Lanka. Cuerpo de 74% poliamida según etiqueta.",
        "en": "Terracotta PINK hipster with smooth fabric, flat-finished edges, small light-colored dog emblem on the front and center back seam. Printed label size S/P/CH (170/68A); made in Sri Lanka. Body is 74% polyamide per original label."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Vistas de catálogo sobre maniquí invisible generadas con IA a partir de fotografías originales. Ajuste, color bajo iluminación de estudio y perfil son ilustrativos; detalles inferiores de fotos originales con corrección de color y nitidez.",
        "en": "Ghost-mannequin catalog views generated with AI from original photos. Fit, studio-lit color and side profile are illustrative; lower detail insets are original photos with color and sharpness corrections."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/collage-details-clean-v3.svg",
          "full": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/collage-details-clean-v3.svg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/front.jpg",
          "full": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/front.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/back.jpg",
          "full": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/back.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/side.jpg",
          "full": "assets/products/underwear-dec04-new/pink-terracotta-hipster-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-black-floral-lace-trim-small",
      "material": {"es": "Pretina de encaje floral y ribetes de encaje en las piernas", "en": "Floral lace waistband and lace leg trim"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty negro con encaje floral",
        "en": "Black Floral Lace-Trim Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Negro",
        "en": "Black"
      },
      "description": {
        "es": "Panty negro con panel liso, pretina y bordes de encaje floral festoneado, costura central posterior y pequeña etiqueta PINK rosa. Talla S/P según etiqueta original.",
        "en": "Black panty with smooth panel, scalloped floral lace waistband and leg edges, center-back seam and small pink PINK tab. Size S/P per original label."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo sobre maniquí invisible generadas con IA a partir de fotografías originales. Ajuste, perfil, tono, cobertura y detalles de confección son ilustrativos. Los tres detalles inferiores del collage son recreaciones ilustrativas con IA. La orientación de la etiqueta posterior es aproximada.",
        "en": "AI-generated ghost-mannequin catalog visualizations based on original photographs. Fit, profile, shade, coverage and construction details are illustrative. The three lower collage details are AI-assisted illustrative recreations. Rear tab orientation is approximate."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/collage-details-clean-v3.svg",
          "full": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/collage-details-clean-v3.svg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/front.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/front.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/back.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/back.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/side.jpg",
          "full": "assets/products/underwear-dec04-new/pink-black-floral-lace-trim-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-do-you-girl-rose-small",
      "underwearStyle": "print",
      "name": {
        "es": "Panty rosa Do You Girl",
        "en": "Do You Girl Pink Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Rosa empolvado",
        "en": "Dusty pink"
      },
      "description": {
        "es": "Panty de tejido liso rosa empolvado con bordes de acabado plano, inscripción blanca «do you girl» al frente y costura central posterior. Talla S/P según etiqueta original. Fabricado en Sri Lanka.",
        "en": "Dusty pink smooth-fabric panty with flat-finished edges, white “do you girl” lettering on the front and center-back seam. Size S/P per original tag. Made in Sri Lanka."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo sobre maniquí invisible generadas con IA a partir de fotografías originales. Ajuste, perfil, tono, cobertura y detalles de confección son ilustrativos. El collage incluye detalles de las fotografías originales.",
        "en": "AI-generated ghost-mannequin catalog visualizations based on original photographs. Fit, profile, shade, coverage and construction details are illustrative. Collage details come from the original photographs."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/collage.svg",
          "full": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/collage.svg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/front.jpg",
          "full": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/front.jpg",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/back.jpg",
          "full": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/back.jpg",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/side.jpg",
          "full": "assets/products/underwear-dec04-new/pink-do-you-girl-rose-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-black-logo-waist-lace-small",
      "material": {"es": "Encaje floral con pretina elástica", "en": "Floral lace with elastic waistband"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty negro de encaje con logo PINK",
        "en": "Black Floral Lace PINK Logo-Waist Panty"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Negro",
        "en": "Black"
      },
      "description": {
        "es": "Panty negro de encaje floral con pretina elástica ancha de letras PINK tono sobre tono y bordes de encaje. Talla S/P/CH según etiqueta original.",
        "en": "Black floral lace panty with a wide elastic waistband featuring tonal PINK lettering and lace edges. Size S/P/CH per original label."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "hiddenFromCatalog": true,
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotografías originales. Las vistas muestran una prenda continua con maniquí invisible; el perfil lateral, el ajuste y la ubicación exacta de algunos detalles del estampado y del encaje son ilustrativos.",
        "en": "AI-generated catalog visualizations based on original photographs. Views depict a continuous garment on a ghost mannequin; side profile, fit and exact placement of certain print and lace details are illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/collage.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/front.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/front.jpg",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/back.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/back.jpg",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/side.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-logo-waist-lace-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-black-floral-waistband-small",
      "material": {"es": "Cuerpo de tejido liso con pretina de encaje floral", "en": "Smooth fabric body with floral lace waistband"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty negro con pretina de encaje floral",
        "en": "Black Floral Lace-Waist Panty"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Negro",
        "en": "Black"
      },
      "description": {
        "es": "Panty negro con pretina ancha de encaje floral semitransparente, letras PINK repetidas en tono sobre tono y tejidas sutilmente en el encaje, pequeña etiqueta rosa PINK en el centro de la espalda y cuerpo de tejido liso opaco. Talla S/P/CH según etiqueta original; fabricado en India.",
        "en": "Black panty with a wide semi-sheer floral lace waistband, faint repeated tonal PINK lettering woven into the lace, a small pink PINK tag at the center back, and a smooth opaque fabric body. Size S/P/CH per original label; made in India."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotografías originales. Las vistas muestran una prenda continua con maniquí invisible; el perfil lateral, el ajuste y la ubicación exacta de algunos detalles del estampado y del encaje son ilustrativos.",
        "en": "AI-generated catalog visualizations based on original photographs. Views depict a continuous garment on a ghost mannequin; side profile, fit and exact placement of certain print and lace details are illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/collage.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/front.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/front.jpg",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/back.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/back.jpg",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/side.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-black-floral-waistband-small-v2/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-leopard-bows-cheekster-small",
      "cut": {"es": "Cheekster", "en": "Cheekster"},
      "underwearStyle": "print",
      "name": {
        "es": "Cheekster leopardo con lazos rosas",
        "en": "Leopard Cheekster with Pink Bows"
      },
      "size": "S/P",
      "color": {
        "es": "Beige, negro y rosa",
        "en": "Beige, black and pink"
      },
      "description": {
        "es": "Cheekster PINK de estampado leopardo con detalles fucsia, letras PINK integradas en el estampado y dos lazos rosas al frente. Espalda estampada sin lazos. Talla S/P según etiqueta Cheeksters; fabricado en Sri Lanka.",
        "en": "PINK leopard-print Cheekster with hot-pink accents, PINK lettering within the print, and two pink front bows. Printed back without bows. Size S/P per original Cheeksters label; made in Sri Lanka."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotografías originales. Las vistas muestran una prenda continua con maniquí invisible; el perfil lateral, el ajuste y la ubicación exacta de algunos detalles del estampado y del encaje son ilustrativos.",
        "en": "AI-generated catalog visualizations based on original photographs. Views depict a continuous garment on a ghost mannequin; side profile, fit and exact placement of certain print and lace details are illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/collage.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/front.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/front.jpg",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/back.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/back.jpg",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/side.jpg",
          "full": "assets/products/underwear-dec04-rebuilt/pink-leopard-bows-cheekster-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "vs-pastel-striped-lace-hiphugger-small",
      "cut": {"es": "Hiphugger de tiro bajo", "en": "Low-rise Hiphugger"},
      "material": {"es": "Pretina de encaje floral", "en": "Floral lace waistband"},
      "brand": "Victoria’s Secret",
      "underwearStyle": "lace",
      "name": {
        "es": "Hiphugger de rayas con encaje",
        "en": "Striped Lace-Waist Hiphugger"
      },
      "size": "S/P/CH",
      "color": {
        "es": "Multicolor con encaje azul marino",
        "en": "Multicolor with navy lace"
      },
      "description": {
        "es": "Panty Hiphugger de tiro bajo con rayas horizontales de distintos anchos en tonos pastel, gris, verde y azul oscuro, pretina ancha de encaje floral azul marino y costuras oscuras en las aberturas. Talla S/P/CH (170/68A) según etiqueta; fabricado en India.",
        "en": "Low-rise Hiphugger panty with horizontal stripes of varying widths in pastel shades, gray, green and dark navy, a wide navy floral lace waistband and dark stitching at the leg openings. Size S/P/CH (170/68A) per label; made in India."
      },
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotografías originales, con maniquí invisible. El perfil lateral, el ajuste y la ubicación exacta de algunos detalles del tejido, estampado y encaje son ilustrativos.",
        "en": "AI-generated ghost-mannequin catalog visualizations based on original photographs. The side profile, fit and exact placement of certain fabric, print and lace details are illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/collage.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/front.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/front.jpg",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/back.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/back.jpg",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/side.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-pastel-striped-lace-hiphugger-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "vs-heather-gray-logo-waist-shortie",
      "sizeDisplay": {"es": "Por confirmar", "en": "To confirm"},
      "cut": {"es": "Shortie", "en": "Shortie"},
      "brand": "Victoria’s Secret",
      "underwearStyle": "plain",
      "name": {
        "es": "Shortie gris con logo en la cintura",
        "en": "Heather Gray Logo-Waist Shortie"
      },
      "size": "Por confirmar / To confirm",
      "color": {
        "es": "Gris jaspeado",
        "en": "Heather gray"
      },
      "description": {
        "es": "Panty tipo shortie de piernas cortas, tejido gris jaspeado y pretina clara con bordes negros y letras VICTORIA’S SECRET repetidas. Talla pendiente de confirmar por etiqueta poco legible.",
        "en": "Shortie-style panty with short legs, heather-gray fabric and a light waistband edged in black with repeating VICTORIA’S SECRET lettering. Size pending confirmation due to faded label."
      },
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 0,
      "status": "sold",
      "hiddenFromCatalog": true,
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotografías originales, con maniquí invisible. El perfil lateral, el ajuste y la ubicación exacta de algunos detalles del tejido, estampado y encaje son ilustrativos.",
        "en": "AI-generated ghost-mannequin catalog visualizations based on original photographs. The side profile, fit and exact placement of certain fabric, print and lace details are illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/collage.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/front.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/front.jpg",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/back.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/back.jpg",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/side.jpg",
          "full": "assets/products/underwear-dec04-batch4/vs-heather-gray-logo-waist-shortie/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-turquoise-leopard-lace-cheekster-small",
      "cut": {"es": "Cheekster de tiro extra bajo", "en": "Extra-low-rise Cheekster"},
      "material": {"es": "Encaje semitransparente de leopardo con ribete de encaje floral", "en": "Semi-sheer leopard-pattern lace with floral lace trim"},
      "brand": "Victoria’s Secret PINK",
      "underwearStyle": "lace",
      "name": {
        "es": "Cheekster turquesa de encaje con motivo leopardo",
        "en": "Turquoise Leopard-Lace Cheekster"
      },
      "size": "S/P",
      "color": {
        "es": "Verde turquesa",
        "en": "Turquoise green"
      },
      "description": {
        "es": "Cheekster PINK de tiro extrabajo con encaje semitransparente de motivo leopardo tono sobre tono, bordes de encaje floral y pequeña etiqueta rosa PINK en el centro de la espalda. Talla S/P según etiqueta; fabricado en Sri Lanka.",
        "en": "Extra-low-rise PINK Cheekster with semi-sheer tonal leopard-pattern lace, floral lace trim and a small pink PINK tab at the center back. Size S/P per label; made in Sri Lanka."
      },
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo generadas con IA a partir de fotografías originales, con maniquí invisible. El perfil lateral, el ajuste y la ubicación exacta de algunos detalles del tejido, estampado y encaje son ilustrativos.",
        "en": "AI-generated ghost-mannequin catalog visualizations based on original photographs. The side profile, fit and exact placement of certain fabric, print and lace details are illustrative."
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/collage.jpg",
          "full": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/collage.jpg",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/front.jpg",
          "full": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/front.jpg",
          "label": {
            "es": "Frente",
            "en": "Front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/back.jpg",
          "full": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/back.jpg",
          "label": {
            "es": "Espalda",
            "en": "Back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/side.jpg",
          "full": "assets/products/underwear-dec04-batch4/pink-turquoise-leopard-lace-cheekster-small/side.jpg",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-red-love-pink-cheeky-small",
      "cut": {"es": "Cheeky de tiro bajo", "en": "Low-rise cheeky"},
      "underwearStyle": "print",
      "name": {
        "es": "Panty rojo Love Pink de corte cheeky",
        "en": "PINK Red Love Pink Cheeky Panty"
      },
      "size": "S/P",
      "color": {
        "es": "Rojo intenso y plateado",
        "en": "Bright red and silver"
      },
      "description": {
        "es": "Panty de tiro bajo PINK de Victoria’s Secret con corte cheeky, aberturas curvas y bordes de tejido liso sin encaje. Estampado cursivo brillante «Love Pink» en la espalda: «Love» a la izquierda y «Pink» a la derecha. Frente liso con pequeño lazo y detalle fruncido; etiqueta PINK centrada en la cintura posterior. Talla S/P según la etiqueta original. Composición exacta no confirmada.",
        "en": "Low-rise Victoria’s Secret PINK cheeky panty with curved leg openings and smooth stitched edges, without lace. Glitter script “Love Pink” across the back: “Love” on the left and “Pink” on the right. Plain red front with a small bow and gathered detail; centered PINK tab at the back waist. Original label size S/P. Exact fiber composition is unconfirmed."
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo editadas con IA a partir de las fotografías originales, en estilo maniquí invisible. La forma, el ajuste y el perfil lateral son ilustrativos. El collage incluye la etiqueta original.",
        "en": "AI-edited ghost-mannequin-style catalog visualizations based on original photographs. Shape, fit and side profile are illustrative. The collage includes the original label."
      },
      "brand": "Victoria’s Secret PINK",
      "department": "women",
      "category": "underwear",
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S/P",
        "en": "1 available · size S/P"
      },
      "images": [
        {
          "src": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/collage.webp",
          "full": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/front.webp",
          "full": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/back.png",
          "full": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/back.png",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/side.webp",
          "full": "assets/products/underwear-dec04-love-pink/pink-red-love-pink-cheeky-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "vs-mint-lace-waist-hiphugger-small",
      "cut": {"es": "Hiphugger de tiro bajo", "en": "Low-rise Hiphugger"},
      "material": {"es": "Cuerpo de tejido liso con pretina de encaje floral", "en": "Smooth fabric body with floral lace waistband"},
      "underwearStyle": "lace",
      "name": {
        "es": "Panty Hiphugger verde menta con pretina de encaje",
        "en": "Victoria’s Secret Mint Lace-Waist Hiphugger"
      },
      "brand": "Victoria’s Secret",
      "department": "women",
      "category": "underwear",
      "size": "S/P/CH",
      "color": {
        "es": "Verde menta claro",
        "en": "Pale mint green"
      },
      "description": {
        "es": "Panty Hiphugger de tiro bajo con pretina ancha de encaje floral, cuerpo liso verde menta y aberturas de pierna con bordes de tejido liso. Talla S/P/CH (170/68A) y fabricación en India según etiqueta original. Composición exacta no confirmada.",
        "en": "Low-rise hiphugger with a wide floral lace waistband, smooth pale mint body and smooth bound leg openings. Original label indicates S/P/CH (170/68A), made in India. Exact fiber composition unconfirmed."
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo editadas con IA a partir de las fotografías originales, en estilo maniquí invisible. La forma, el ajuste y la vista lateral son ilustrativos. El collage incluye la etiqueta original.",
        "en": "AI-edited ghost-mannequin-style catalog views based on the original garment photographs. Shape, fit and side view are illustrative. The collage includes the original label."
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla S",
        "en": "1 available · size S"
      },
      "images": [
        {
          "src": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/collage.webp",
          "full": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/front.webp",
          "full": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/back.webp",
          "full": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/side.webp",
          "full": "assets/products/dec04-final/vs-mint-lace-waist-hiphugger-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "ambiance-turquoise-sleeveless-top-small",
      "name": {
        "es": "Top turquesa sin mangas",
        "en": "Turquoise Sleeveless Top"
      },
      "brand": "Ambiance Apparel",
      "department": "women",
      "category": "tops",
      "size": "S",
      "color": {
        "es": "Turquesa",
        "en": "Turquoise"
      },
      "description": {
        "es": "Top turquesa sin mangas de Ambiance Apparel, con cuello ancho de tejido acanalado y silueta entallada. 95% algodón y 5% spandex según etiqueta original. Estilo 61201, fabricado en Camboya. Talla S.",
        "en": "Turquoise Ambiance Apparel sleeveless top with a wide ribbed neckline and fitted silhouette. Original label: 95% cotton, 5% spandex, style 61201, made in Cambodia, size S."
      },
      "photoNote": {
        "es": "Visualizaciones de catálogo editadas con IA a partir de las fotografías originales, en estilo maniquí invisible. La forma, el ajuste y la vista lateral son ilustrativos. El collage incluye la etiqueta original.",
        "en": "AI-edited ghost-mannequin-style catalog views based on the original garment photographs. Shape, fit and side view are illustrative. The collage includes the original label."
      },
      "price": 20,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "images": [
        {
          "src": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/collage.webp",
          "full": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/front.webp",
          "full": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/back.webp",
          "full": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/side.webp",
          "full": "assets/products/dec04-final/ambiance-turquoise-sleeveless-top-small/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "aeropostale-turquoise-zip-hoodie-large",
      "name": {
        "es": "Sudadera turquesa AERO con capucha y cierre",
        "en": "AERO Turquoise Full-Zip Hoodie"
      },
      "brand": "Aéropostale",
      "department": "women",
      "category": "sweaters",
      "size": "L/G",
      "color": {
        "es": "Turquesa intenso",
        "en": "Bright turquoise"
      },
      "description": {
        "es": "Sudadera Aéropostale con capucha, cierre frontal completo, cordones color crema, bolsillos frontales divididos y puños y bajo acanalados. Aplicaciones AERO color crema con contorno verde claro y texto NYC ATH. EST. 1987 Reg. Tmk. Espalda lisa e interior afelpado. Talla L/G, fabricada en China según la etiqueta; composición no confirmada.",
        "en": "Aéropostale hooded sweatshirt with full front zipper, cream drawstrings, split front pockets, ribbed cuffs and hem. Cream AERO appliqué with pale green outlines and NYC ATH. EST. 1987 Reg. Tmk. lettering. Plain back and brushed interior. Label size L/G, made in China; exact fiber composition unconfirmed."
      },
      "photoNote": {
        "es": "Vistas de catálogo en estilo maniquí invisible, creadas con IA a partir de las fotos de la prenda. El ajuste, la textura, los detalles gráficos y la vista lateral son ilustrativos. El collage incluye la etiqueta original.",
        "en": "AI-created ghost-mannequin-style catalog views based on the garment photographs. Fit, texture, graphic details and side view are illustrative. The collage includes the original label."
      },
      "price": 40,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "quantity": 0,
      "status": "sold",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "images": [
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/collage.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/front.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/back.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/side.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-zip-hoodie-large/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "aeropostale-turquoise-star-graphic-tee-medium",
      "name": {
        "es": "Camiseta turquesa Aéropostale con estrellas",
        "en": "Aéropostale Turquoise Star Graphic T-Shirt"
      },
      "brand": "Aéropostale",
      "department": "women",
      "category": "tshirts",
      "size": "M/M",
      "color": {
        "es": "Turquesa claro",
        "en": "Light turquoise"
      },
      "description": {
        "es": "Camiseta Aéropostale de manga corta, cuello redondo y silueta entallada, con letras metálicas cursivas y estrellas brillantes en el frente. Espalda lisa. Etiqueta original: talla M/M, 100% algodón, fabricada en Guatemala.",
        "en": "Aéropostale fitted short-sleeve crewneck T-shirt with metallic cursive lettering and sparkling stars on the front. Plain back. Original label: size M/M, 100% cotton, made in Guatemala."
      },
      "photoNote": {
        "es": "Vistas de catálogo en estilo maniquí invisible, creadas con IA a partir de las fotos de la prenda. El ajuste, la textura, los detalles gráficos y la vista lateral son ilustrativos. El collage incluye la etiqueta original.",
        "en": "AI-created ghost-mannequin-style catalog views based on the garment photographs. Fit, texture, graphic details and side view are illustrative. The collage includes the original label."
      },
      "price": 25,
      "priceUnit": {
        "es": "",
        "en": ""
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible",
        "en": "1 available"
      },
      "images": [
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/collage.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/front.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/back.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/side.webp",
          "full": "assets/products/dec04-final/aeropostale-turquoise-star-graphic-tee-medium/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    }
,
    {
      "id": "vs-navy-bold-waist",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "plain",
      "brand": "Victoria’s Secret",
      "name": {
        "es": "Panty azul marino con logo frontal grande",
        "en": "Navy Bold Front Logo Underwear"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "M",
      "cut": {"es": "Hiphugger / Hipster", "en": "Hiphugger / Hipster"},
      "material": {"es": "Cuerpo y refuerzo: 91 % poliamida, 9 % elastano. Pretina: 81 % poliamida, 18 % elastano, 1 % otras fibras.", "en": "Body and gusset: 91% polyamide, 9% elastane. Waistband: 81% polyamide, 18% elastane, 1% other fiber."},
      "color": {
        "es": "Azul marino",
        "en": "Navy blue"
      },
      "quantity": 0,
      "status": "sold",
      "hiddenFromCatalog": true,
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "description": {
        "es": "Panty azul marino de pretina ancha con una sola inscripción VICTORIA’S SECRET en letras claras al frente, panel inferior acanalado y espalda lisa. Corte hiphugger/hipster, talla M (170/72A), fabricado en China según etiqueta original.",
        "en": "Navy underwear with a wide waistband, one bold light-colored VICTORIA’S SECRET inscription on the front, ribbed lower front panel and plain back. Hiphugger/hipster cut, size M (170/72A), made in China per original label."
      },
      "photoNote": {
        "es": "Vistas de catálogo ilustrativas con maniquí invisible, generadas con IA a partir de las fotografías originales; el collage incluye un detalle de la prenda real. La vista lateral y el ajuste son ilustrativos.",
        "en": "Illustrative AI-assisted ghost-mannequin catalog views based on original photographs; the collage includes a close-up of the real garment. Side view and fit are illustrative."
      },
      "showCollageInGallery": true,
      "galleryViewCount": 4,
      "images": [
        {
          "src": "assets/products/underwear-dec12/vs-navy-bold-waist/collage.webp",
          "full": "assets/products/underwear-dec12/vs-navy-bold-waist/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-navy-bold-waist/front.webp",
          "full": "assets/products/underwear-dec12/vs-navy-bold-waist/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-navy-bold-waist/back.webp",
          "full": "assets/products/underwear-dec12/vs-navy-bold-waist/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-navy-bold-waist/side.webp",
          "full": "assets/products/underwear-dec12/vs-navy-bold-waist/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-black-front-logo",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "plain",
      "brand": "Victoria’s Secret PINK",
      "name": {
        "es": "Panty PINK negro con logo frontal pequeño",
        "en": "Black PINK Underwear with Small Front Logo"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "Por confirmar / To confirm",
      "sizeDisplay": {
        "es": "Por confirmar",
        "en": "To confirm"
      },
      "color": {
        "es": "Negro",
        "en": "Black"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla por confirmar",
        "en": "1 available · size to confirm"
      },
      "description": {
        "es": "Panty negro de tejido liso con un pequeño logo PINK claro cerca de un extremo de la pretina delantera, costuras visibles y espalda sin logo. Talla y composición por confirmar.",
        "en": "Solid black underwear with a small light-colored PINK logo near one end of the front waistband, visible stitching and an unbranded back. Size and fiber content to confirm."
      },
      "photoNote": {
        "es": "Vistas de catálogo ilustrativas con maniquí invisible, generadas con IA a partir de las fotografías originales; el collage incluye un detalle de la prenda real. La vista lateral y el ajuste son ilustrativos.",
        "en": "Illustrative AI-assisted ghost-mannequin catalog views based on original photographs; the collage includes a close-up of the real garment. Side view and fit are illustrative."
      },
      "showCollageInGallery": true,
      "galleryViewCount": 4,
      "images": [
        {
          "src": "assets/products/underwear-dec12/pink-black-front-logo/collage.webp",
          "full": "assets/products/underwear-dec12/pink-black-front-logo/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-black-front-logo/front.webp",
          "full": "assets/products/underwear-dec12/pink-black-front-logo/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-black-front-logo/back.webp",
          "full": "assets/products/underwear-dec12/pink-black-front-logo/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-black-front-logo/side.webp",
          "full": "assets/products/underwear-dec12/pink-black-front-logo/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-black-rear-tab",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "plain",
      "brand": "Victoria’s Secret PINK",
      "name": {
        "es": "Panty PINK negro con etiqueta vertical posterior",
        "en": "Black PINK Underwear with Vertical Rear Tab"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "Por confirmar / To confirm",
      "sizeDisplay": {
        "es": "Por confirmar",
        "en": "To confirm"
      },
      "color": {
        "es": "Negro",
        "en": "Black"
      },
      "quantity": 0,
      "status": "sold",
      "saleReportedOn": "2026-12-17",
      "stock": {
        "es": "Vendida",
        "en": "Sold"
      },
      "description": {
        "es": "Panty negro liso, frente sin logo y pequeña etiqueta negra vertical con letras PINK rosadas en el centro de la pretina posterior. Talla y composición por confirmar.",
        "en": "Plain black underwear with an unbranded front and a small vertical black tab with pink PINK lettering at the center of the back waistband. Size and fiber content to confirm."
      },
      "photoNote": {
        "es": "Vistas de catálogo ilustrativas con maniquí invisible, generadas con IA a partir de las fotografías originales; el collage incluye un detalle de la prenda real. La vista lateral y el ajuste son ilustrativos.",
        "en": "Illustrative AI-assisted ghost-mannequin catalog views based on original photographs; the collage includes a close-up of the real garment. Side view and fit are illustrative."
      },
      "showCollageInGallery": true,
      "galleryViewCount": 4,
      "images": [
        {
          "src": "assets/products/underwear-dec12/pink-black-rear-tab/collage.webp",
          "full": "assets/products/underwear-dec12/pink-black-rear-tab/collage.webp",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-black-rear-tab/front.webp",
          "full": "assets/products/underwear-dec12/pink-black-rear-tab/front.webp",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-black-rear-tab/back.webp",
          "full": "assets/products/underwear-dec12/pink-black-rear-tab/back.webp",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-black-rear-tab/side.webp",
          "full": "assets/products/underwear-dec12/pink-black-rear-tab/side.webp",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "vs-ivory-high-leg-medium",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "plain",
      "brand": "Victoria’s Secret",
      "name": {
        "es": "Panty marfil de pierna alta con corazón rosa",
        "en": "Ivory High-Leg Brief with Pink Heart"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "M",
      "cut": {
        "es": "Panty de pierna alta (High-Leg Brief)",
        "en": "High-Leg Brief"
      },
      "material": {
        "es": "95 % algodón, 5 % elastano",
        "en": "95% cotton, 5% elastane"
      },
      "color": {
        "es": "Blanco marfil",
        "en": "Ivory white"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla M",
        "en": "1 available · size M"
      },
      "description": {
        "es": "Panty de pierna alta Victoria’s Secret en blanco marfil, con pequeño emblema rosa VS y corazón en el frente, pretina elástica con logotipo y corazones a tono, ribetes lisos y espalda sin encaje. Talla M/M y fabricación en Sri Lanka según etiqueta original.",
        "en": "Ivory Victoria’s Secret high-leg brief with a small pink VS heart emblem on the front, tonal logo-and-heart elastic waistband, smooth bound edges and a plain lace-free back. Original label indicates M/M and made in Sri Lanka."
      },
      "photoNote": {
        "es": "Vistas de catálogo ilustrativas con maniquí invisible generadas con IA a partir de las fotos originales. El collage incluye un recorte de la etiqueta real. El detalle del logotipo, el ajuste y el perfil reconstruido son aproximados.",
        "en": "Illustrative AI-assisted ghost-mannequin catalog views based on original photos. The collage includes a crop of the actual label. Logo detail, fit and reconstructed side profile are approximate."
      },
      "showCollageInGallery": true,
      "galleryViewCount": 4,
      "images": [
        {
          "src": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/collage.png",
          "full": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/collage.png",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/front.png",
          "full": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/front.png",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/back.png",
          "full": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/back.png",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/side.png",
          "full": "assets/products/underwear-dec12/vs-ivory-high-leg-medium/side.png",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    },
    {
      "id": "pink-red-gold-stars-lace-medium",
      "department": "women",
      "category": "underwear",
      "underwearStyle": "lace",
      "brand": "Victoria’s Secret PINK",
      "name": {
        "es": "Panty rojo de encaje con cinco estrellas doradas",
        "en": "Red Lace Panty with Five Gold Stars"
      },
      "price": 13,
      "priceUnit": {
        "es": "c/u",
        "en": "each"
      },
      "size": "M",
      "material": {
        "es": "Tejido liso con encaje floral y apliques dorados",
        "en": "Smooth fabric with floral lace and gold-tone studs"
      },
      "color": {
        "es": "Rojo intenso y dorado",
        "en": "Bright red and gold"
      },
      "quantity": 1,
      "stock": {
        "es": "1 disponible · talla M",
        "en": "1 available · size M"
      },
      "description": {
        "es": "Panty PINK rojo con cinco estrellas de cinco puntas formadas por pequeños apliques dorados en el frente de la pretina de encaje floral. Ribetes anchos de encaje en las aberturas de las piernas, panel central liso, interior rosa y espalda sin estrellas, con costura central y pequeña etiqueta PINK vertical centrada en la pretina posterior. Talla M (170/72A), hecho en Sri Lanka según etiqueta original. Composición exacta y denominación del corte no confirmadas.",
        "en": "Red PINK panty with five five-point stars made of small gold-tone studs on the front floral-lace waistband. Wide lace leg trim, smooth center panel, pink interior and a star-free back with center seam and small vertical PINK tab at the center rear waistband. Original label size M (170/72A), made in Sri Lanka. Exact fiber content and official cut name unconfirmed."
      },
      "photoNote": {
        "es": "Vistas de catálogo ilustrativas con maniquí invisible generadas con IA a partir de las fotografías originales; el collage incluye un recorte de la etiqueta real. El ajuste, el encaje y el perfil son aproximados.",
        "en": "Illustrative AI-assisted ghost-mannequin catalog views based on original photographs; the collage includes a crop of the actual label. Fit, lace pattern and side profile are approximate."
      },
      "showCollageInGallery": true,
      "galleryViewCount": 4,
      "images": [
        {
          "src": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/collage.png",
          "full": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/collage.png",
          "label": {
            "es": "Collage",
            "en": "Collage"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/front.png",
          "full": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/front.png",
          "label": {
            "es": "Frente ilustrativo",
            "en": "Illustrative front"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/back.png",
          "full": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/back.png",
          "label": {
            "es": "Espalda ilustrativa",
            "en": "Illustrative back"
          }
        },
        {
          "src": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/side.png",
          "full": "assets/products/underwear-dec12/pink-red-gold-stars-lace-medium/side.png",
          "label": {
            "es": "Lateral ilustrativo",
            "en": "Illustrative side"
          }
        }
      ]
    }
  ].map(product => ({
    // Standard galleries store the collage first and the individual front next.
    // Variant listings use their first style's photo. Sets can specify their own group view.
    primaryImageIndex: product.variants?.[0]?.imageIndex ?? (product.images.length > 1 ? 1 : 0),
    ...product
  })).map(withRetailGallery);

  window.BOW_UNDERWEAR_OFFERS = [
    {id: 'underwear', quantity: 3, unitPrice: 13, total: 35}
  ];

  // Public customer-inquiry number supplied by the shop owner.
  window.BOW_PURCHASE_CONFIG = {sellerWhatsApp: '15404069434', sellerEmail: ''};
})();
