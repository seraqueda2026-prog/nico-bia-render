// Elenco do Vila Amparo: variações dos visuais do kit (pedra, objetos de mão e bebê são desenhados em set.tsx)
import {LOOKS, SHAPES} from '../../engine/chars/charparts';
const L = LOOKS as any, S = SHAPES as any;
const v = (n: string, base: string, o: any = {}) => { L[n] = {...L[base], hat: undefined, mustache: false, glasses: false, apron: false, bigArms: false, lace: false, ...o}; S[n] = S[base]; };
// Nilo: 61 anos (branco, casaco ocre) e as idades de flashback
const coat = {outfit: 'suit', main: '#c08a2a', second: '#f4ead6', accent: '#8a5a1a', pants: '#4a3a2e', shoe: '#3a2620', wide: 1.0, scale: 1.0};
v('nilo', 'youngman', {...coat, hairStyle: 'part', hair: '#c9c4d6'});
v('nilo40', 'youngman', {...coat, hairStyle: 'part', hair: '#7a6a62', glasses: true});
v('nilo20', 'youngman', {hairStyle: 'part', hair: '#4a2a18', outfit: 'vest', main: '#c08a2a', second: '#f4ead6', accent: '#8a5a1a', pants: '#4a3a2e', scale: 0.97});
v('nilo7', 'youngman', {hairStyle: 'kid', hair: '#4a2a18', outfit: 'tee', main: '#c08a2a', second: '#f4ead6', accent: '#f4ead6', pants: '#4a3a2e', scale: 0.68, headK: 1.12, shoe: '#5a3a28'});
v('nilo5', 'youngman', {hairStyle: 'kid', hair: '#4a2a18', outfit: 'tee', main: '#c08a2a', second: '#f4ead6', accent: '#f4ead6', pants: '#4a3a2e', scale: 0.62, headK: 1.14, shoe: '#f0d8c0'});
// Benta: fundidora, coque escuro, avental de couro
v('benta', 'youngwoman', {hairStyle: 'bun', hair: '#4a2418', outfit: 'suit', main: '#3f6a72', second: '#e8dcc0', accent: '#3f6a72', pants: '#3a3a46', apron: true, apronCol: '#8a5a30', scale: 1.0, shoe: '#3a2620'});
v('aurelio', 'mayor', {hairStyle: 'slick', hair: '#8a868e', outfit: 'suit', main: '#26232e', second: '#f8f4ea', accent: '#6a1a2a', pants: '#1f1c26', wide: 1.12, scale: 1.04});
// filha de Aurélio: a mesma aparência (cabelo preto curto, roupa cinza) com ou sem pedra
v('filha', 'youngwoman', {hairStyle: 'wave', hair: '#231c22', outfit: 'dress', main: '#6e6c74', second: '#d8d6d4', accent: '#46444c', dots: '#8e8c94', scale: 0.93});
v('cons1', 'mayor', {hair: '#2a2024', main: '#4a2030', accent: '#d8b040', glasses: true});
v('cons2', 'youngman', {outfit: 'suit', hairStyle: 'slick', hair: '#d8d4dc', main: '#2a3450', second: '#ffffff', accent: '#8a1a2a', pants: '#20283a'});
v('cons3', 'youngwoman', {hairStyle: 'bun', hair: '#2a1a14', outfit: 'suit', main: '#5a1a2a', second: '#f4ead6', accent: '#d8b040', pants: '#2a1620'});
v('tes', 'youngman', {outfit: 'suit', hairStyle: 'part', hair: '#5a4a3a', main: '#2e4a3a', second: '#f4ead6', accent: '#d8a020', pants: '#1f2a22', glasses: true, mustache: true});
v('esposa', 'youngwoman', {hairStyle: 'bob', hair: '#c8862a', outfit: 'dress', main: '#8a2a4a', second: '#f4ead6', accent: '#d8b040', dots: '#b8506a'});
// moradores sem idade
v('r1', 'man', {main: '#c8b8a0', second: '#6a6a80'});
v('r2', 'woman', {main: '#a87a6a', hair: '#2a1a14', hairStyle: 'bun'});
v('r3', 'youngman', {main: '#7a8a6a', second: '#e8dcc0', hair: '#8a5a30', hairStyle: 'kid'});
v('r4', 'youngwoman', {main: '#6a7a98', hair: '#1a1216', hairStyle: 'bob'});
v('r5', 'rancher', {main: '#8a6a50'});
v('r6', 'shopper', {main: '#8a7aa0'});
v('r7', 'baker', {main: '#d8d0c0', apron: true});
v('r8', 'youngwoman', {main: '#c87a4a', hair: '#5a2a18'});
v('barq', 'grandma', {main: '#1f4a5a', second: '#8ab0b8', accent: '#14303a', hair: '#c8d8dc', coatHead: true});
v('filho', 'youngman', {hairStyle: 'kid', hair: '#2a1a14', outfit: 'tee', main: '#c8702a', second: '#f4ead6', accent: '#f4ead6', pants: '#3a2a20', scale: 0.66, headK: 1.12});
export {};
