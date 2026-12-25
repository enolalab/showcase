import type { ProductDocs } from '../types';
import type { Lang } from '../i18n';
import { dotagenDocs } from './dotagen';
import { sunsetDocs } from './sunset';
import { gridScreenDocs } from './grid-screen';
import { linearCliDocs } from './linear-cli';
import { sunbeamDocs } from './sunbeam';
import { dotagenDocsVi } from './vi/dotagen';
import { sunsetDocsVi } from './vi/sunset';
import { gridScreenDocsVi } from './vi/grid-screen';
import { linearCliDocsVi } from './vi/linear-cli';
import { sunbeamDocsVi } from './vi/sunbeam';

const docsMapEn: Record<string, ProductDocs> = {
  dotagen: dotagenDocs,
  sunset: sunsetDocs,
  'grid-screen': gridScreenDocs,
  'linear-cli': linearCliDocs,
  sunbeam: sunbeamDocs,
};

const docsMapVi: Record<string, ProductDocs> = {
  dotagen: dotagenDocsVi,
  sunset: sunsetDocsVi,
  'grid-screen': gridScreenDocsVi,
  'linear-cli': linearCliDocsVi,
  sunbeam: sunbeamDocsVi,
};

export function getProductDocs(productId: string, lang: Lang = 'en'): ProductDocs | undefined {
  if (lang === 'vi') {
    return docsMapVi[productId] ?? docsMapEn[productId];
  }
  return docsMapEn[productId];
}
