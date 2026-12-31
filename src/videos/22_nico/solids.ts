import {LOCS, ox} from './scenes';
type Box = [number, number, number, number, number, number, string];
export const DEEP: Record<string, number> = {cozinha: -2.2, sala: -2.6, banheiro: -2.2, corredor: -1.6, alagada: -2.6, espelhos: -2.4, fachada: -2.0, quarto: -2.0, palco: -3.0, cozinhaM: -2.2, banheiroSemVaso: -2.2, memoria: -2.9};
export const SOLIDS: Box[] = LOCS.filter((l) => DEEP[l] !== undefined).map((l) => [ox(l) - 13, ox(l) + 13, 0, 6, DEEP[l] - 0.15, DEEP[l], 'parede ' + l]);
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
