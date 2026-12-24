// node tools/cutout.mjs in.jpg out.webp [in2 out2 ...]: removes the background from photos of people.
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import { execFileSync } from 'child_process'; import path from 'path';
const cache = path.join(import.meta.dirname, '.cache'), req = createRequire(path.join(cache, 'bg/package.json')), { removeBackground } = req('@imgly/background-removal-node');
const a = process.argv.slice(2), publicPath = pathToFileURL(path.join(cache, 'bg/node_modules/@imgly/background-removal-node/dist') + '/').href;
for (let i = 0; i < a.length; i += 2) {
  const png = path.join(cache, `in-${process.pid}.png`), cut = path.join(cache, `cut-${process.pid}.png`);
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2])', a[i], png]);
  fs.writeFileSync(cut, Buffer.from(await (await removeBackground(pathToFileURL(png).href, { model: 'medium', publicPath })).arrayBuffer()));
  execFileSync('python3', ['-W', 'ignore', '-c', `import sys;from PIL import Image
m=Image.open(sys.argv[1]).convert("RGBA");m.putalpha(m.getchannel("A").point(lambda v:max(0,min(255,int((v-40)*1.275)))));m.thumbnail((1280,2000));m.save(sys.argv[2],quality=88)`, cut, a[i + 1]]);
  fs.rmSync(png); fs.rmSync(cut); console.log(a[i + 1]);
}
