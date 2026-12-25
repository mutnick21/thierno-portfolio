/* Exporte la vidéo : chaque image de scene.html est capturée par Chromium
   (Playwright) et envoyée à ffmpeg, puis voix et musique sont mixées.
   Usage : node render.mjs <dossier de scene.html> <sortie.mp4> <musique.wav> [voix.wav tempo.json] [fps]
   tempo.json (écrit par voix.py) étire chaque scène à la durée de sa phrase ;
   les boucles (paquets, ondes) gardent l'horloge de la vidéo.
   Demande playwright (npm i playwright) et ffmpeg dans le PATH. */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const [dossier, sortie, musique, voix, tempoF, fpsArg] = process.argv.slice(2);
const FPS = Number(fpsArg || 30);
const muet = sortie.replace(/\.mp4$/, '-muet.mp4');
const tempo = tempoF ? JSON.parse(readFileSync(tempoF, 'utf8')) : null;

/* temps de la vidéo -> temps de la scène */
function versScene(T) {
  if (!tempo) return T;
  const { scene: s, video: v } = tempo;
  let i = 0;
  while (i < s.length - 2 && T >= v[i + 1]) i++;
  return s[i] + (T - v[i]) * (s[i + 1] - s[i]) / (v[i + 1] - v[i]);
}

const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(path.join(dossier, 'scene.html')).href);
await p.evaluate(() => document.fonts.ready);
const duree = tempo ? tempo.video[tempo.video.length - 1] : await p.evaluate(() => window.DUREE);
const total = Math.round(duree * FPS);

const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-color_range', 'tv', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', muet], { stdio: ['pipe', 'inherit', 'inherit'] });
const ecrire = (buf) => new Promise((ok) => (ff.stdin.write(buf) ? ok() : ff.stdin.once('drain', ok)));

const t0 = Date.now();
for (let i = 0; i < total; i++) {
  const T = i / FPS;
  await p.evaluate(([t, h]) => window.rendu(t, h), [versScene(T), T]);
  await ecrire(await p.screenshot({ type: 'jpeg', quality: 95 }));
  if (i % (FPS * 10) === 0) console.log(`${T.toFixed(0)} s / ${duree.toFixed(0)} s (${((Date.now() - t0) / 1000).toFixed(0)} s écoulées)`);
}
ff.stdin.end();
await new Promise((ok) => ff.on('close', ok));
await b.close();

/* mixage : la musique s'efface sous la voix, puis volume web (-16 LUFS, crête -1,5 dB) */
const entrees = ['-i', muet, '-i', musique, ...(voix ? ['-i', voix] : [])];
const filtre = voix
  ? '[1:a]volume=0.2[m];[2:a]aformat=channel_layouts=stereo,asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.02:ratio=8:attack=40:release=600[d];[d][v2]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]'
  : '[1:a]loudnorm=I=-16:TP=-1.5:LRA=11[a]';
await new Promise((ok, ko) => spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...entrees, '-filter_complex', filtre, '-map', '0:v', '-map', '[a]',
  '-c:v', 'copy', '-bsf:v', 'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-shortest', '-movflags', '+faststart', sortie],
  { stdio: 'inherit' }).on('close', (c) => (c ? ko(new Error('ffmpeg ' + c)) : ok())));
console.log('vidéo prête :', sortie);
