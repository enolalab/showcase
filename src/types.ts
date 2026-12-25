export type ProductStatus = 'active' | 'in-development' | 'maintained';

export type ProductCategory =
  | 'developer-tools'
  | 'desktop'
  | 'automation'
  | 'computer-vision';

export interface Product {
  id: string;
  name: string;
  summary: string;
  status: ProductStatus;
  category: ProductCategory;
  techStack: string[];
  docsUrl: string;
  repoUrl: string;
  releaseUrl: string | null;
  thumbnail: string | null;
  featured: boolean;
}

export interface Registry {
  meta: {
    name: string;
    description: string;
  };
  products: Product[];
}

export type DocBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'code'; lang?: string; title?: string; code: string }
  | { type: 'callout'; tone: 'note' | 'warning'; title: string; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface DocPage {
  slug: string;
  title: string;
  lead: string;
  blocks: DocBlock[];
}

export interface DocGroup {
  label: string;
  pages: DocPage[];
}

export interface ProductDocs {
  productId: string;
  groups: DocGroup[];
}
