import {LOCS, ox} from './scenes';
type Box = [number, number, number, number, number, number, string];
export const DEEP: Record<string, number> = {cozinha: -2.2, oficina: -2.6, sotao: -2.2, quartoB: -2.2, conselho: -2.8, mina: -2.4, quartoN: -2.2, oficinaFria: -2.6, oficinaVazia: -2.6, arquivo: -2.8, cozinhaDia: -2.2};
export const SOLIDS: Box[] = LOCS.filter((l) => DEEP[l] !== undefined).map((l) => [ox(l) - 13, ox(l) + 13, 0, 6, DEEP[l] - 0.15, DEEP[l], 'parede ' + l]);
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
