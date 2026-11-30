import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
const build=fs.readFileSync(path.join(root,'build.mjs'),'utf8');

test('the original Scholaris homepage and branding are restored',()=>{
  assert.match(index,/<title>Scholaris · Study and practice<\/title>/);
  assert.match(index,/Scholaris · Learning resources/);
  assert.match(index,/<span class="crest" aria-hidden="true">S<\/span>/);
  assert.match(index,/Schol<span>aris<\/span>/);
  assert.match(index,/async function viewHome\(\)\{return viewOriginalHome\(\)\}/);
  assert.doesNotMatch(index,/examrevision-home\.html|examrevision-home-active|scholaris-examrevision-action/);
  assert.doesNotMatch(build,/copyFile\('examrevision-home\.html'/);
  assert.match(index,/games\/bundled\/manifest\.json/);
});
