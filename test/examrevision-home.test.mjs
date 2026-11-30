import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
const capture=fs.readFileSync(path.join(root,'examrevision-home.html'),'utf8');
const build=fs.readFileSync(path.join(root,'build.mjs'),'utf8');
const vercel=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));

test('ExamRevision capture is a visible full-screen homepage with matching browser branding',()=>{
  assert.match(index,/<title>ExamRevision \| Ireland's leading education platform<\/title>/);
  assert.match(index,/rel="icon" type="image\/x-icon" href="https:\/\/examrevision\.ie\/favicon\.ico"/);
  assert.match(index,/src="\/examrevision-home\.html"/);
  assert.match(index,/height:100dvh/);
  assert.match(index,/body\.examrevision-home-active header\.site/);
  assert.match(capture,/<title>ExamRevision \| Ireland's leading education platform<\/title>/);
  assert.match(capture,/rel="icon" type="image\/x-icon" href="https:\/\/examrevision\.ie\/favicon\.ico"/);
  assert.match(capture,/<base href="https:\/\/examrevision\.ie\/">/);
  assert.match(capture,/id="er-app-navbar"/);
  assert.doesNotMatch(capture,/#er-app-navbar\s*\{[^}]*display:\s*none/i);
  assert.match(build,/copyFile\('examrevision-home\.html','dist\/examrevision-home\.html'\)/);
  const rewrite=new RegExp(`^${vercel.rewrites[0].source}$`);
  assert.equal(rewrite.test('/examrevision-home.html'),false,'the capture file must bypass the app-shell rewrite');
  assert.equal(rewrite.test('/examrevision-home'),false,'the clean-URL capture path must bypass the app-shell rewrite');
});
