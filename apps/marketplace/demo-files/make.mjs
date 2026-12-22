/**
 * The files that made-up listings point to: a floor plan, a manual, a tour, a
 * sound and a 3D model. Drawn here from nothing, so they belong to nobody else.
 *
 *   node apps/marketplace/demo-files/make.mjs
 *
 * The results are committed, because the film needs `ffmpeg`. Without it,
 * the one that is there stays.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FOLDER = join(import.meta.dirname, '../public/demo');

/** In metres from the top left corner, which is how the plan and the film know them. */
const ROOMS = [
  { name: 'Living', x: 0, y: 0, width: 6.4, height: 5.2, color: '#e7efe9' },
  { name: 'Kitchen', x: 6.4, y: 0, width: 4.8, height: 3.4, color: '#f4ead9' },
  { name: 'Bath', x: 6.4, y: 3.4, width: 2.2, height: 1.8, color: '#dfe9f1' },
  { name: 'Hall', x: 0, y: 5.2, width: 11.2, height: 1.4, color: '#f1f0ec' },
  { name: 'Store', x: 8.6, y: 3.4, width: 2.6, height: 1.8, color: '#eceaf2' },
  { name: 'Bedroom', x: 0, y: 6.6, width: 5.8, height: 3, color: '#f0e4e4' },
  { name: 'Study', x: 5.8, y: 6.6, width: 5.4, height: 3, color: '#e6ecdd' },
];
const DOORS = [
  { x: 6.4, y: 1.4, isUpright: true },
  { x: 3, y: 5.2 },
  { x: 7, y: 5.2 },
  { x: 9.4, y: 5.2 },
  { x: 2.4, y: 6.6 },
  { x: 8, y: 6.6 },
];
const WALL = '#23282d';

function floorPlan() {
  const metre = 72;
  const [marginX, marginY] = [77, 14];
  const px = (metres) => Math.round(metres * metre);
  const rooms = ROOMS.map(({ name, x, y, width, height, color }) => {
    const [left, top] = [marginX + px(x), marginY + px(y)];
    return `  <rect x="${left}" y="${top}" width="${px(width)}" height="${px(height)}" fill="${color}" stroke="${WALL}" stroke-width="8"/>
  <text x="${left + px(width) / 2}" y="${top + px(height) / 2}">${name}</text>
  <text class="size" x="${left + px(width) / 2}" y="${top + px(height) / 2 + 26}">${(width * height).toFixed(1)} m²</text>`;
  });
  const doors = DOORS.map(({ x, y, isUpright }) => {
    const [width, height] = isUpright ? [10, px(0.9)] : [px(0.9), 10];
    const [left, top] = isUpright
      ? [marginX - 5 + px(x), marginY + px(y)]
      : [marginX + px(x), marginY - 5 + px(y)];
    return `  <rect x="${left}" y="${top}" width="${width}" height="${height}" fill="#fff"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 720" width="960" height="720">
  <style>text{font:600 20px system-ui,sans-serif;text-anchor:middle;fill:${WALL}}.size{font-weight:400;font-size:17px}</style>
  <rect width="960" height="720" fill="#fff"/>
${[...rooms, ...doors].join('\n')}
</svg>
`;
}

/** One page of text. A PDF says at which byte each of its parts starts. */
function manual() {
  const lines = [
    [24, 'Made-up manual'],
    [12, 'This file belongs to a demo. Nothing in it is about a real thing.'],
    [12, ''],
    [14, 'Before you start'],
    [12, '1. Put it on a flat floor.'],
    [12, '2. Check that nothing is missing.'],
    [12, '3. Keep this page for later.'],
    [12, ''],
    [14, 'Once a year'],
    [12, 'Clean it, tighten the screws, and write down the date.'],
  ];
  const text = lines
    .map(([size, line]) => `/F1 ${size} Tf (${line}) Tj 0 -26 Td`)
    .join('\n');
  const content = `BT 72 760 Td\n${text}\nET`;
  const parts = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let file = '%PDF-1.4\n';
  const starts = parts.map((part, index) => {
    const start = file.length;
    file += `${index + 1} 0 obj\n${part}\nendobj\n`;
    return `${String(start).padStart(10, '0')} 00000 n \n`;
  });
  return `${file}xref
0 ${parts.length + 1}
0000000000 65535 f 
${starts.join('')}trailer
<< /Size ${parts.length + 1} /Root 1 0 R >>
startxref
${file.length}
%%EOF
`;
}

/** Eight notes that fade out like a plucked string. */
function sound() {
  const rate = 11_025;
  const notes = [262, 330, 392, 523, 440, 392, 330, 262];
  const perNote = Math.round(rate * 0.4);
  const samples = Buffer.alloc(notes.length * perNote * 2);
  notes.forEach((pitch, note) => {
    for (let i = 0; i < perNote; i++) {
      const time = i / rate;
      const tone =
        Math.sin(2 * Math.PI * pitch * time) +
        0.4 * Math.sin(4 * Math.PI * pitch * time);
      const loudness = 0.45 * Math.min(1, time * 200) * Math.exp(-6 * time);
      samples.writeInt16LE(
        Math.round(tone * loudness * 32_767),
        (note * perNote + i) * 2,
      );
    }
  });
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + samples.length, 4);
  header.write('WAVEfmt ', 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // uncompressed
  header.writeUInt16LE(1, 22); // one channel
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(samples.length, 40);
  return Buffer.concat([header, samples]);
}

/** A steel angle: its outline from the side, pulled 30 millimetres wide. */
function bracket() {
  // The two flat ends are made of these: corners of the outline, counterclockwise.
  const outline = [
    [0, 0],
    [60, 0],
    [60, 5],
    [5, 5],
    [5, 60],
    [0, 60],
  ];
  const halves = [
    [0, 1, 2],
    [0, 2, 3],
    [0, 3, 4],
    [0, 4, 5],
  ];
  const width = 30;
  const at = (corner, y) => [outline[corner][0], y, outline[corner][1]];
  const triangles = [
    ...halves.map((corners) => corners.map((corner) => at(corner, 0))),
    ...halves.map((corners) =>
      corners.toReversed().map((corner) => at(corner, width)),
    ),
    ...outline.flatMap((_, corner) => {
      const next = (corner + 1) % outline.length;
      return [
        [at(corner, 0), at(corner, width), at(next, width)],
        [at(corner, 0), at(next, width), at(next, 0)],
      ];
    }),
  ];
  const file = Buffer.alloc(84 + triangles.length * 50);
  file.write('Made-up bracket, in millimetres', 0);
  file.writeUInt32LE(triangles.length, 80);
  triangles.forEach((triangle, index) => {
    [normalOf(triangle), ...triangle].flat().forEach((value, position) => {
      file.writeFloatLE(value, 84 + index * 50 + position * 4);
    });
  });
  return file;
}

function normalOf([a, b, c]) {
  const [u, v] = [b, c].map((point) => point.map((n, axis) => n - a[axis]));
  const cross = [
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0],
  ];
  const length = Math.hypot(...cross) || 1;
  return cross.map((n) => n / length);
}

/** A dot walks through the rooms of the plan. */
function film(path) {
  const [width, height, perSecond, seconds] = [480, 416, 15, 6];
  const metre = 40;
  const stops = [
    [3, 7.8],
    [3, 5.9],
    [3.4, 2.6],
    [6.4, 1.8],
    [8.8, 1.8],
    [6.4, 1.8],
    [3.4, 2.6],
    [3.4, 5.9],
    [8.4, 5.9],
    [8.4, 8],
  ];
  const frames = Array.from({ length: perSecond * seconds }, (_, index) => {
    const way = (index / (perSecond * seconds - 1)) * (stops.length - 1);
    const from = Math.min(Math.floor(way), stops.length - 2);
    const [x, y] = [0, 1].map(
      (axis) =>
        stops[from][axis] +
        (stops[from + 1][axis] - stops[from][axis]) * (way - from),
    );
    return frame(width, height, metre, x, y);
  });
  const { status, error } = spawnSync(
    'ffmpeg',
    // prettier-ignore
    ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
      '-s', `${width}x${height}`, '-r', String(perSecond), '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '30',
      // The start of the file says all, so it plays before it is here.
      '-movflags', '+faststart', '-fflags', '+bitexact', path],
    { input: Buffer.concat(frames), stdio: ['pipe', 'inherit', 'inherit'] },
  );
  if (error || status) console.warn('No new film: ffmpeg is missing or failed');
}

function frame(width, height, metre, dotX, dotY) {
  const pixels = Buffer.alloc(width * height * 3, 255);
  const paint = (x, y, color) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    pixels.writeUIntBE(parseInt(color.slice(1), 16), (y * width + x) * 3, 3);
  };
  const [left, top] = [16, 16];
  for (const room of ROOMS) {
    const [w, h] = [room.width * metre, room.height * metre];
    for (let y = 0; y <= h; y++) {
      for (let x = 0; x <= w; x++) {
        const isWall = x < 2 || y < 2 || x > w - 2 || y > h - 2;
        paint(
          Math.round(left + room.x * metre + x),
          Math.round(top + room.y * metre + y),
          isWall ? WALL : room.color,
        );
      }
    }
  }
  for (const { x, y, isUpright } of DOORS) {
    for (let along = 3; along < 0.9 * metre; along++) {
      for (let across = -3; across <= 3; across++) {
        const [dx, dy] = isUpright ? [across, along] : [along, across];
        paint(
          Math.round(left + x * metre + dx),
          Math.round(top + y * metre + dy),
          '#ffffff',
        );
      }
    }
  }
  const radius = 9;
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy > radius * radius) continue;
      paint(
        Math.round(left + dotX * metre + dx),
        Math.round(top + dotY * metre + dy),
        '#c2410c',
      );
    }
  }
  return pixels;
}

mkdirSync(FOLDER, { recursive: true });
writeFileSync(join(FOLDER, 'plan.svg'), floorPlan());
writeFileSync(join(FOLDER, 'manual.pdf'), manual());
writeFileSync(join(FOLDER, 'sample.wav'), sound());
writeFileSync(join(FOLDER, 'bracket.stl'), bracket());
film(join(FOLDER, 'tour.mp4'));
