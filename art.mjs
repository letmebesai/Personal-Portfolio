import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public", { recursive: true });
await sharp("assets/sai-srinivas-photo.jpeg")
  .extract({ left: 0, top: 270, width: 720, height: 800 })
  .resize(560)
  .webp()
  .toFile("public/sai.webp");
const w = 2000,
  h = 950,
  buf = Buffer.alloc(w * h * 3);
for (let i = 0; i < w * h; i++) buf.set([9, 13, 15], 3 * i);
for (let r = 0; r < 130; r++)
  for (let j = 0; j < 1400; j++) {
    const t = r / 130,
      x = j / 1400,
      a = x * 8 + t * 3;
    const y =
      0.69 +
      0.22 * Math.sin(a + 1.5) +
      0.12 * Math.cos(x * 12 - t * 4) +
      0.22 * t -
      0.28 * x;
    const k = (Math.floor(y * h) * w + Math.floor(x * w)) * 3;
    const b = (0.25 + 0.75 * x) * (0.35 + 0.65 * Math.cos(t * 6) ** 2);
    for (let d of [0, 3, w * 3, w * 3 + 3])
      for (let c = 0; c < 3; c++)
        buf[k + d + c] += Math.min(255 - buf[k + d + c], b * [78, 220, 187][c]);
  }
await sharp(buf, { raw: { width: w, height: h, channels: 3 } })
  .webp({ quality: 92 })
  .toFile("public/field.webp");
