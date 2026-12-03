// Exact brand artwork and photographed labels are composed as graphic layers.
// Imagegen is used only for the Southpole photographic lettering correction.
// No font is substituted for a brand mark and no label text is regenerated here.
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clothing = path.join(root, 'assets/products/clothes');
const details = path.join(root, 'assets/products/source-details');
const brands = path.join(root, 'assets/brands');
const baseCommit = '0ac4d471087718e7bbd3158cb9438c915706b9cd';
const navy = '#102a43';
const pink = '#ff83a4';
const gold = '#c69135';
const prep = process.argv.includes('--prepare-sources');
const data = (b, mime = 'image/png') => `data:${mime};base64,${b.toString('base64')}`;
const image = (b, x, y, w, h, attrs = '') => `<image href="${data(b)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" ${attrs}/>`;
const svg = (w, h, content) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${content}</svg>`);
const base = (name) => execFileSync('git', ['show', `${baseCommit}:assets/products/clothes/${name}.png`], {cwd:root, maxBuffer:20*1024*1024});
await fs.mkdir(details, {recursive:true});
await fs.mkdir(brands, {recursive:true});

const crops = [
  ['american-eagle-racerback-label.png', 'IMG_3412.jpeg', {left:380,top:460,width:380,height:380}],
  ['american-eagle-racerback-brand-tag.png', 'IMG_3412.jpeg', {left:433,top:575,width:262,height:66}],
  ['american-eagle-racerback-size-tag.png', 'IMG_3412.jpeg', {left:516,top:639,width:87,height:94}],
  ['american-eagle-favorite-t-label.png', 'IMG_3415.jpeg', {left:220,top:480,width:560,height:560}],
  ['american-eagle-knit-label.png', 'IMG_3417.jpeg', {left:170,top:550,width:600,height:600}],
  ['southpole-original-label.png', 'IMG_3407.jpeg', {left:280,top:390,width:480,height:480}],
  ['southpole-brand-tag.png', 'IMG_3407.jpeg', {left:345,top:508,width:359,height:128}],
  ['southpole-size-tag.png', 'IMG_3407.jpeg', {left:457,top:638,width:143,height:112}],
  ['southpole-original-chest-print.png', 'IMG_3406.jpeg', {left:155,top:255,width:795,height:580}]
];
if (prep) {
  const uploads = path.resolve(root, '../upload');
  for (const [output, source, crop] of crops) {
    await sharp(path.join(uploads,source)).extract(crop).png().toFile(path.join(details,output));
  }
  await fs.writeFile(path.join(details,'label-crops.json'), JSON.stringify({
    method:'Direct crops of supplied photographs; no generative redraw, text replacement, sharpening or color adjustment.',
    crops:crops.map(([file,source,rectangle])=>({file,source,rectangle}))
  },null,2)+'\n');
}

const ae = await fs.readFile(path.join(brands, 'american-eagle-official-wordmark-white.png'));
const sp = await fs.readFile(path.join(brands, 'southpole-official-wordmark.png'));
const readDetail = (name) => fs.readFile(path.join(details,name));
const circle = (b,cx,cy,r,color,id) => `<circle cx="${cx}" cy="${cy}" r="${r+8}" fill="white"/><defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>${image(b,cx-r,cy-r,r*2,r*2,`clip-path="url(#${id})"`)}<circle cx="${cx}" cy="${cy}" r="${r+3}" fill="none" stroke="${color}" stroke-width="3"/>`;
const aeHeader = (clear,x,y,w,h) => `<rect x="${clear[0]}" y="${clear[1]}" width="${clear[2]}" height="${clear[3]}" fill="white"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${navy}"/>${image(ae,x+24,y+18,w-48,h-36)}`;

// Replace the generated tank neck tags with its actual two photographed tags.
const tankBrand = await readDetail('american-eagle-racerback-brand-tag.png');
const tankSize = await readDetail('american-eagle-racerback-size-tag.png');
const tankFrontName = 'american_eagle_striped_racerback_coral_gray_S_front';
await sharp(base(tankFrontName)).composite([{input:svg(1086,1448,
  image(tankBrand,480,135,132,34)+image(tankSize,522,165,44,47)
)}]).png().toFile(path.join(clothing,tankFrontName+'.png'));

const aeJobs = [
  {name:'american_eagle_favorite_t_gray_S_collage',w:1122,h:1402,
    header:aeHeader([72,12,528,171],82,30,508,128),
    label:circle(await readDetail('american-eagle-favorite-t-label.png'),213,1114,158,pink,'favorite-label')},
  {name:'american_eagle_striped_racerback_coral_gray_S_collage',w:1254,h:1254,
    header:aeHeader([29,19,754,120],40,29,730,104),
    label:circle(await readDetail('american-eagle-racerback-label.png'),737,722,150,pink,'tank-label'),
    extra:image(tankBrand,305,291,85,22)+image(tankSize,334,313,28,30)+
      `<rect x="640" y="904" width="184" height="173" rx="28" fill="#ec1d6b"/><text x="732" y="948" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="38" font-weight="700">SIZE</text><text x="732" y="1035" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="70" font-weight="700">S/P</text>`},
  {name:'american_eagle_marled_knit_top_black_ivory_S_collage',w:1254,h:1254,
    header:aeHeader([30,20,750,110],40,27,730,100),
    label:circle(await readDetail('american-eagle-knit-label.png'),748,697,151,pink,'knit-label')}
];
for (const job of aeJobs) {
  await sharp(base(job.name)).composite([{input:svg(job.w,job.h,job.header+job.label+(job.extra||''))}]).png().toFile(path.join(clothing,job.name+'.png'));
  console.log(`Updated ${job.name}.png`);
}

// The approved imagegen front/side must already exist at the final image paths.
// Patch only the front's small neck tags, preserving the original photo lettering.
const spFront = path.join(clothing,'southpole_lace_up_top_red_L_front.png');
const frontBuffer = await fs.readFile(spFront);
const fixedFront = await sharp(frontBuffer).composite([{input:svg(1122,1402,
  image(await readDetail('southpole-brand-tag.png'),514,72,100,36)+
  image(await readDetail('southpole-size-tag.png'),546,106,40,31)
)}]).png().toBuffer();
await fs.writeFile(spFront,fixedFront);

// Crop whitespace for layout only. Detect the red garment, retaining a margin
// that includes the photographic edge and shadow; no garment pixels are painted.
async function fitRedGarment(file,x,y,w,h) {
  const input=await fs.readFile(path.join(clothing,file));
  const {data:pixels,info}=await sharp(input).removeAlpha().raw().toBuffer({resolveWithObject:true});
  let minX=info.width,minY=info.height,maxX=0,maxY=0;
  for(let row=0;row<info.height;row++) for(let col=0;col<info.width;col++) {
    const i=(row*info.width+col)*info.channels;
    if(pixels[i]>125 && pixels[i+1]<pixels[i]*0.73 && pixels[i+2]<pixels[i]*0.73) {
      minX=Math.min(minX,col);minY=Math.min(minY,row);maxX=Math.max(maxX,col);maxY=Math.max(maxY,row);
    }
  }
  const left=Math.max(0,minX-25),top=Math.max(0,minY-20);
  const width=Math.min(info.width-left,maxX-minX+51),height=Math.min(info.height-top,maxY-minY+51);
  const crop=await sharp(input).extract({left,top,width,height}).png().toBuffer();
  return image(crop,x,y,w,h);
}
const front = await fitRedGarment('southpole_lace_up_top_red_L_front.png',42,254,488,938);
const back = await fitRedGarment('southpole_lace_up_top_red_L_back.png',812,249,240,428);
const side = await fitRedGarment('southpole_lace_up_top_red_L_side.png',805,746,250,464);
const originalPrint = await readDetail('southpole-original-chest-print.png');
const caption=(text,x,y,w)=>`<rect x="${x-w/2}" y="${y-27}" width="${w}" height="38" rx="14" fill="#f5e7ce"/><text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" fill="#251607">${text}</text>`;
const spCollage=svg(1122,1402,`
  <rect width="1122" height="1402" fill="white"/>
  <rect x="13" y="13" width="1096" height="1376" fill="none" stroke="${gold}" stroke-width="3"/>
  ${image(sp,211,43,700,101)}
  <path d="M195 205H308 M814 205H927" stroke="${gold}" stroke-width="2"/>
  <text x="561" y="220" text-anchor="middle" font-family="Georgia,serif" font-size="45" letter-spacing="5" fill="#211305">LACE-UP TOP</text>
  ${front}${back}${side}
  <defs><clipPath id="real-print"><rect x="546" y="402" width="245" height="179" rx="10"/></clipPath></defs>
  ${image(originalPrint,546,402,245,179,'clip-path="url(#real-print)"')}
  <rect x="546" y="402" width="245" height="179" rx="10" fill="none" stroke="${gold}" stroke-width="2"/>
  <text x="668" y="612" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#5e4528">ORIGINAL PRINT DETAIL</text>
  ${circle(await readDetail('southpole-original-label.png'),663,835,131,gold,'southpole-label')}
  <text x="663" y="999" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#5e4528">ORIGINAL LABEL</text>
  <rect x="563" y="1032" width="200" height="153" rx="20" fill="#f5e7ce" stroke="${gold}" stroke-width="1.5"/>
  <text x="663" y="1075" text-anchor="middle" font-family="Georgia,serif" font-size="33" fill="#211305">SIZE</text>
  <text x="663" y="1162" text-anchor="middle" font-family="Georgia,serif" font-size="84" fill="#211305">L</text>
  ${caption('FRONT',286,1230,154)}${caption('BACK',932,713,148)}${caption('SIDE',930,1244,146)}
  <rect x="54" y="1280" width="1014" height="93" rx="28" fill="#fbf4e7" stroke="${gold}" stroke-width="2"/>
  <path d="M392 1297V1357 M730 1297V1357" stroke="${gold}" stroke-width="1.5"/>
  <g text-anchor="middle" font-family="Arial,sans-serif" font-size="24" fill="#211305">
    <text x="223" y="1318">LACE-UP</text><text x="223" y="1350">FRONT</text>
    <text x="561" y="1318">ANIMAL-PRINT</text><text x="561" y="1350">ACCENTS</text>
    <text x="899" y="1318">RUCHED</text><text x="899" y="1350">SIDES</text>
  </g>`);
await sharp(spCollage).png().toFile(path.join(clothing,'southpole_lace_up_top_red_L_collage.png'));
console.log('Updated Southpole front and collage using its corrected photo masters and actual label/print crops.');
