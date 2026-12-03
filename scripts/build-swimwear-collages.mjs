// Native catalog layout: imagegen photo masters + exact brand/label artwork.
// Brand and label lettering are never redrawn or typeset as substitute logos.
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clothing = path.join(root, 'assets/products/clothes');
const details = path.join(root, 'assets/products/source-details');
const brands = path.join(root, 'assets/brands');
const uploads = path.resolve(root, '../upload');
const svg = (w,h,body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
const image = (b,x,y,w,h,extra='') => `<image href="data:image/png;base64,${b.toString('base64')}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" ${extra}/>`;
const crops = [
  ['old-navy-floral-bikini-original-label.png','IMG_3441(3).jpeg',{left:405,top:575,width:635,height:635},0],
  ['old-navy-brown-bikini-original-label.png','IMG_3447(2).jpeg',{left:330,top:550,width:520,height:520},0],
  ['decree-bikini-original-label-upright.png','IMG_3443(2).jpeg',{left:710,top:305,width:190,height:190},180],
  ['decree-bikini-brand-tag-upright.png','IMG_3443(2).jpeg',{left:733,top:356,width:134,height:82},180]
];

if (process.argv.includes('--prepare-sources')) {
  await fs.mkdir(details,{recursive:true});
  for (const [name,source,rectangle,rotation] of crops) {
    let pipeline = sharp(path.join(uploads,source)).extract(rectangle);
    if (rotation) pipeline = pipeline.rotate(rotation);
    await pipeline.png().toFile(path.join(details,name));
  }
  await fs.writeFile(path.join(details,'swimwear-label-crops.json'),JSON.stringify({
    method:'Direct photographic crops and 180-degree rotation for the upside-down Decree tag. No text regeneration, font replacement, retouching or sharpening.',
    crops:crops.map(([file,source,rectangle,rotation])=>({file,source,rectangle,rotation}))
  },null,2)+'\n');
  await sharp(path.join(brands,'old-navy-official-oval.svg'),{density:600})
    .resize({width:1000}).png().toFile(path.join(brands,'old-navy-official-oval.png'));
}

const jobs = [
  {prefix:'old_navy_floral_bikini_magenta_S',title:'FLORAL BIKINI SET',size:'S',
    label:'old-navy-floral-bikini-original-label.png',brand:'old-navy',accent:'#bb3978',tint:'#fbedf4',
    detail:['FLORAL PRINT','HALTER TIES','SIDE-TIE BOTTOMS']},
  {prefix:'decree_floral_bikini_red_brown_S',title:'FLORAL BIKINI SET',size:'S',
    label:'decree-bikini-original-label-upright.png',brand:'decree',accent:'#a33c32',tint:'#fbf0e8',
    detail:['TWO FLORAL PRINTS','HALTER TIES','RUFFLED WAIST']},
  {prefix:'old_navy_string_bikini_brown_XS',title:'STRING BIKINI SET',size:'XS',
    label:'old-navy-brown-bikini-original-label.png',brand:'old-navy',accent:'#71513d',tint:'#f5eee7',
    detail:['CHOCOLATE BROWN','TRIANGLE TOP','SIDE-TIE BOTTOMS']}
];

const officialOldNavy = await fs.readFile(path.join(brands,'old-navy-official-oval.png'));
// Original Decree crest and wordmark extracted from JCPenney's 2008 annual
// report. The garment's photographed sewn label remains in the inset below.
const officialDecree = await fs.readFile(path.join(brands,'decree-original-2008.png'));
const labelCircle = (b,cx,cy,r,color,id) => `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>${image(b,cx-r,cy-r,2*r,2*r,`clip-path="url(#${id})"`)}<circle cx="${cx}" cy="${cy}" r="${r+4}" fill="none" stroke="${color}" stroke-width="3"/>`;
const caption = (text,x,y,tint,color,w=170) => `<rect x="${x-w/2}" y="${y-29}" width="${w}" height="42" rx="18" fill="${tint}"/><text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" letter-spacing="2" fill="${color}">${text}</text>`;

// Restrict cropping to white studio margins. Retain garment edges and a margin.
// No garment pixels are painted, repaired, or replaced by this layout script.
async function photo(prefix,view,x,y,w,h) {
  const bytes=await fs.readFile(path.join(clothing,`${prefix}_${view}.png`));
  const {data:pixels,info}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
  let x0=info.width,y0=info.height,x1=0,y1=0;
  for(let row=0;row<info.height;row++) for(let col=0;col<info.width;col++) {
    const i=(row*info.width+col)*info.channels;
    const lo=Math.min(pixels[i],pixels[i+1],pixels[i+2]);
    const hi=Math.max(pixels[i],pixels[i+1],pixels[i+2]);
    if(lo<210 || hi-lo>35){x0=Math.min(x0,col);y0=Math.min(y0,row);x1=Math.max(x1,col);y1=Math.max(y1,row);}
  }
  if(x1<=x0 || y1<=y0)throw new Error(`No garment bounds detected: ${prefix} ${view}`);
  const left=Math.max(0,x0-22),top=Math.max(0,y0-22);
  const width=Math.min(info.width-left,x1-x0+45),height=Math.min(info.height-top,y1-y0+45);
  const fit=await sharp(bytes).extract({left,top,width,height}).png().toBuffer();
  return image(fit,x,y,w,h);
}

for(const job of jobs) {
  const requested=process.argv.find(arg=>arg.startsWith('--only='))?.slice(7);
  if(requested && job.prefix!==requested)continue;
  const front=await photo(job.prefix,'front',50,300,700,880);
  const back=await photo(job.prefix,'back',845,300,430,470);
  const side=await photo(job.prefix,'side',845,860,430,470);
  const label=await fs.readFile(path.join(details,job.label));
  const header=job.brand==='old-navy'
    ? image(officialOldNavy,470,43,460,166)
    : image(officialDecree,595,30,210,184);
  const page=svg(1400,1600,`
    <rect width="1400" height="1600" fill="white"/>
    <rect x="18" y="18" width="1364" height="1564" fill="none" stroke="${job.accent}" stroke-width="2"/>
    ${header}
    <text x="700" y="264" text-anchor="middle" font-family="Georgia,serif" font-size="37" letter-spacing="4" fill="#29211e">${job.title}</text>
    <path d="M70 283H1330" stroke="${job.accent}" stroke-width="1" opacity=".45"/>
    ${front}${back}${side}
    ${caption('FRONT',400,1216,job.tint,job.accent)}
    ${caption('BACK',1060,810,job.tint,job.accent)}
    ${caption('SIDE',1060,1372,job.tint,job.accent)}
    ${labelCircle(label,218,1376,124,job.accent,job.prefix+'-label')}
    <text x="218" y="1540" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#665950">ORIGINAL LABEL</text>
    <rect x="414" y="1272" width="180" height="174" rx="22" fill="${job.tint}" stroke="${job.accent}" stroke-width="1.5"/>
    <text x="504" y="1319" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" letter-spacing="3" fill="#665950">SIZE</text>
    <text x="504" y="1418" text-anchor="middle" font-family="Georgia,serif" font-size="91" fill="#29211e">${job.size}</text>
    <text x="504" y="1490" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#665950">TOP + BOTTOM</text>
    <rect x="660" y="1435" width="670" height="117" rx="22" fill="${job.tint}"/>
    <g text-anchor="middle" font-family="Arial,sans-serif" font-size="22" fill="#29211e">
      <text x="995" y="1468">${job.detail[0]}</text>
      <text x="995" y="1500">${job.detail[1]}</text>
      <text x="995" y="1532">${job.detail[2]}</text>
    </g>`);
  const file=path.join(clothing,job.prefix+'_collage.png');
  await sharp(page).png().toFile(file);
  console.log(path.relative(root,file));
}
