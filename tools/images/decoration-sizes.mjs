// Writes src/data/decorationSizes.ts: for every picture in public/images/shape/
// (leaves, flowers, trays ...), its width and height and the box of what is
// drawn in it (alpha above 40). DecorationEdgeClamp lays a decoration out at
// its size before its picture has loaded and checks that what it draws keeps
// clear of the text.
// Run again after adding or replacing a picture there:
//   node tools/images/decoration-sizes.mjs
import { readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../..", import.meta.url));
const dir = join(root, "public", "images", "shape");
const files = readdirSync(dir, { recursive: true })
  .map(String)
  .filter((f) => /\.(webp|png)$/.test(f))
  .map((f) => f.split("\\").join("/"))
  .sort();

const lines = [];
for (const f of files) {
  const { data, info } = await sharp(join(dir, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x1 = info.width, y1 = info.height, x2 = -1, y2 = -1;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 40) {
        if (x < x1) x1 = x;
        if (x > x2) x2 = x;
        if (y < y1) y1 = y;
        if (y > y2) y2 = y;
      }
  if (x2 < 0) [x1, y1, x2, y2] = [0, 0, info.width - 1, info.height - 1];
  lines.push(`  ${JSON.stringify(f)}: [${info.width}, ${info.height}, ${x1}, ${y1}, ${x2 + 1}, ${y2 + 1}],`);
}

const out = join(root, "src", "data", "decorationSizes.ts");
writeFileSync(
  out,
  `// Made by tools/images/decoration-sizes.mjs: run it again after changing public/images/shape/.\n` +
    `/** Each decoration picture by its path under /images/shape/: width, height, and the box of what it draws (left, top, right, bottom). */\n` +
    `export const DECORATION_SIZES: Record<string, [number, number, number, number, number, number]> = {\n` +
    lines.join("\n") +
    `\n};\n`,
);
console.log(`${lines.length} pictures -> ${relative(root, out)}`);
