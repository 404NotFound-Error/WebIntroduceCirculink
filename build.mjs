import fs from 'node:fs';
import { media } from './media.mjs';
fs.mkdirSync('dist/assets', {recursive:true});
for (const file of fs.readdirSync('dist/assets')) {
  if (!media.includes('assets/' + file)) throw new Error('Unexpected file in dist/assets: ' + file);
}
for (const file of ['index.html','style.css','app.js', ...media]) fs.copyFileSync(file,'dist/'+file);
