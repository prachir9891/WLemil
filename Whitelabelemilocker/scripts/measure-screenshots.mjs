import fs from "node:fs/promises";
import { inflateSync } from "node:zlib";
function decode(buffer) {
  let cursor = 8,
    width,
    height,
    channels;
  const chunks = [];
  while (cursor < buffer.length) {
    const length = buffer.readUInt32BE(cursor),
      type = buffer.toString("ascii", cursor + 4, cursor + 8),
      data = buffer.subarray(cursor + 8, cursor + 8 + length);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      channels = data[9] === 6 ? 4 : data[9] === 2 ? 3 : 0;
      if (data[8] !== 8 || !channels) throw Error("Unsupported PNG encoding");
    }
    if (type === "IDAT") chunks.push(data);
    cursor += length + 12;
  }
  const raw = inflateSync(Buffer.concat(chunks)),
    stride = width * channels,
    pixels = Buffer.alloc(stride * height);
  let offset = 0;
  const paeth = (a, b, c) => {
    const p = a + b - c,
      pa = Math.abs(p - a),
      pb = Math.abs(p - b),
      pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
  };
  for (let y = 0; y < height; y++) {
    const filter = raw[offset++];
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? pixels[y * stride + x - channels] : 0,
        b = y ? pixels[(y - 1) * stride + x] : 0,
        c = y && x >= channels ? pixels[(y - 1) * stride + x - channels] : 0;
      const predictor = [0, a, b, Math.floor((a + b) / 2), paeth(a, b, c)][
        filter
      ];
      pixels[y * stride + x] = (raw[offset++] + predictor) & 255;
    }
  }
  return { width, height, channels, pixels };
}
const files = await fs.readdir("reference/comparisons"),
  results = [];
for (const file of files.filter((x) => x.endsWith("-reference.png"))) {
  const local = file.replace("-reference.png", "-local.png");
  if (!files.includes(local)) continue;
  const a = decode(await fs.readFile("reference/comparisons/" + file)),
    b = decode(await fs.readFile("reference/comparisons/" + local));
  if (a.width !== b.width || a.height !== b.height) {
    results.push({ file, sizeMismatch: true });
    continue;
  }
  let changed = 0,
    total = 0;
  for (let p = 0; p < a.width * a.height; p++) {
    let max = 0;
    for (let c = 0; c < 3; c++) {
      const difference = Math.abs(
        a.pixels[p * a.channels + c] - b.pixels[p * b.channels + c],
      );
      max = Math.max(max, difference);
      total += difference;
    }
    if (max > 16) changed++;
  }
  results.push({
    file,
    changedPixelsPercent: Number(
      ((changed / (a.width * a.height)) * 100).toFixed(2),
    ),
    meanChannelDifference: Number(
      (total / (a.width * a.height * 3)).toFixed(3),
    ),
  });
}
await fs.writeFile(
  "reference/pixel-comparison-report.json",
  JSON.stringify(
    {
      note: "Pixel differences include animation phase, image loading, live content changes, and antialiasing. These metrics do not certify pixel-perfect equivalence.",
      results,
    },
    null,
    2,
  ),
);
console.log("Measured", results.length, "screenshot pairs");
console.log(
  results
    .sort((a, b) => b.changedPixelsPercent - a.changedPixelsPercent)
    .slice(0, 10),
);
