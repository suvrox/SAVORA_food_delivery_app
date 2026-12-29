import sharp from "sharp";
import fs from "node:fs";

const px = (id, w = 1400) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const us = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&fm=jpg&q=85`;

export const photos = {
  hero: [px(10922926, 2000), 1500],
  "b-truffle": [px(5474630), 960],
  "b-smoke": [px(18713424), 900],
  "b-double": [px(34407501), 900],
  "b-orange": [px(18713429), 900],
  "p-classic": [px(34380267), 960],
  "p-pepperoni": [us("1628840042765-356cda07504e"), 900],
  "p-wood": [us("1574071318508-1cdbab80d002"), 900],
  "p-chicken": [us("1565299624946-b28f40a0ae38"), 900],
  "a-alfredo": [px(11220208, 1800), 1000, [0.28, 0.2, 0.44, 0.58]],
  "a-carbonara": [us("1612874742237-6526221588e3"), 900],
  "a-penne": [px(14930724), 900],
  "a-chicken": [px(19062760), 900],
  wings: [px(32067295), 960],
  fries: [px(18467142), 960],
  lava: [px(36183209), 960],
  "d-cheesecake": [px(33687987), 900],
  "d-tiramisu": [px(30242755), 900],
  "d-pastry": [px(10831511), 900],
  "i-thali": [px(35539324), 960],
  "i-butter": [px(29685054), 900],
  "i-paneer": [us("1631452180519-c014fe946bc7"), 900],
  "i-biryani": [px(12737656), 900],
  "c-noodles": [px(2347383), 900],
  "c-chowmein": [px(40263070), 900],
  "c-rice": [us("1603133872878-684f208fb84b"), 900],
  "c-dumpling": [px(6440091), 900],
  "v-mango": [px(5817624), 900],
  "v-citrus": [px(4871113), 900],
  "v-coffee": [px(38028984), 900],
  "v-mojito": [px(7259042), 900],
  "k-combo": [px(19247580), 1100],
  "k-family": [px(4262005), 1000],
  "k-weekend": [px(36038762), 1000],
  "k-limited": [px(36602166), 1000],
  "k-feast": [px(40262819), 900],
  chef: [us("1577219491135-ce391730fb2c"), 1100],
  kitchen: [px(3054690), 1000],
  plating: [px(38127716), 1000],
  interior: [us("1517248135467-4c7edcad34c4"), 1100],
  "loc-2": [us("1555396273-367ea4eb4db5"), 1000],
  "loc-3": [px(35269841), 1000],
  dining: [us("1414235077428-338989a2e8c0"), 1000],
  catering: [px(32611697), 1100],
  "g-1": [px(6223177), 800],
  "g-2": [px(10560087), 800],
  "g-3": [px(38391498), 800],
  "g-4": [px(16892379), 800],
  "g-5": [px(33430560), 800],
  "g-6": [px(32872596), 800],
  "g-7": [px(33813614), 800],
  table: [px(32738698), 1000],
};

if (process.argv[1].endsWith("fetch-photos.mjs")) {
  fs.mkdirSync("public/img", { recursive: true });
  await Promise.all(Object.entries(photos).map(async ([k, [u, w, c]]) => {
    const r = await fetch(u);
    if (!r.ok) throw new Error(k + " " + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    let img = sharp(buf);
    if (c) { const m = await sharp(buf).metadata(); img = img.extract({ left: Math.round(m.width*c[0]), top: Math.round(m.height*c[1]), width: Math.round(m.width*c[2]), height: Math.round(m.height*c[3]) }); }
    const z = k === "hero" ? 1800 : Math.round(w * 1.15);
    await img.resize({ width: z, height: z, fit: "inside", withoutEnlargement: true })
      .modulate({ saturation: 1.06 }).webp({ quality: 76, effort: 5 }).toFile(`public/img/${k}.webp`);
  }));
  const total = fs.readdirSync("public/img").reduce((a, f) => a + fs.statSync("public/img/" + f).size, 0);
  console.log("total MB", (total / 1e6).toFixed(2));
}
