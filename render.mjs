// node render.mjs <bloco 0-19>  -> out/pNN.mp4  (precisa do bundle em ./bundle)
import {renderMedia, selectComposition} from '@remotion/renderer';

const TOTAL = 18618, BLOCOS = 20, TAM = Math.ceil(TOTAL / BLOCOS);
const i = Number(process.argv[2]);
if (!Number.isInteger(i) || i < 0 || i >= BLOCOS) throw new Error('bloco deve ser de 0 a 19');

const opts = {chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 600000};
const composition = await selectComposition({serveUrl: 'bundle', id: 'H1080', ...opts});
if (composition.durationInFrames !== TOTAL) throw new Error(`esperado ${TOTAL} quadros, veio ${composition.durationInFrames}`);
const frameRange = [i * TAM, Math.min((i + 1) * TAM, TOTAL) - 1];
await renderMedia({composition, serveUrl: 'bundle', codec: 'h264', crf: 18, x264Preset: 'medium', imageFormat: 'jpeg', jpegQuality: 95,
  muted: true, pixelFormat: 'yuv420p', colorSpace: 'bt709', frameRange, outputLocation: `out/p${String(i).padStart(2, '0')}.mp4`, ...opts});
