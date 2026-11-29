import { beleza } from './pages/beleza.mjs';
import { grafica } from './pages/grafica.mjs';
import { moveis } from './pages/moveis.mjs';
import { otica } from './pages/otica.mjs';
import { petshop } from './pages/petshop.mjs';
import { uniformes } from './pages/uniformes.mjs';

const all = { beleza, grafica, moveis, otica, petshop, uniformes };

export function specDe(nicho, slug) {
  return all[nicho]?.[String(slug)] || null;
}
