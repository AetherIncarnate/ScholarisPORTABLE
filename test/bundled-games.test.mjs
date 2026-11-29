import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';

const root=path.resolve(import.meta.dirname,'..');
const bundledDir=path.join(root,'games','bundled');
const manifest=JSON.parse(fs.readFileSync(path.join(bundledDir,'manifest.json'),'utf8'));

test('bundled game payloads live in standalone files and load from the static catalogue',()=>{
  const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.ok(Buffer.byteLength(index)<1_000_000,'index.html should stay below 1 MB');
  assert.ok(!index.includes('MANIFEST_GAMES='),'game HTML and image payloads must not be inlined in the application');
  assert.ok(!index.includes('REPAIRED_GAME_HTML='),'repaired game payloads must not be inlined in the application');
  assert.equal(manifest.games.length,33);

  for(const game of manifest.games){
    assert.match(game.htmlGzipUrl,/^\/games\/bundled\/assets\/[\w-]+\.html\.gz$/);
    const htmlPath=path.join(root,game.htmlGzipUrl.slice(1));
    const html=gunzipSync(fs.readFileSync(htmlPath)).toString('utf8');
    assert.ok(html.length>0,`${game.name} has a non-empty HTML payload`);
    assert.match(game.img,/^\/games\/bundled\/assets\/[\w-]+\.(?:jpg|png|webp)$/);
    assert.ok(fs.statSync(path.join(root,game.img.slice(1))).size>0,`${game.name} has a thumbnail`);
  }

  const repairs=JSON.parse(fs.readFileSync(path.join(bundledDir,'repairs.json'),'utf8'));
  assert.ok(repairs['/games/paper-io-2.html']);
  assert.ok(gunzipSync(fs.readFileSync(path.join(root,repairs['/games/paper-io-2.html'].slice(1)))).length>0);
});
