export interface category {
    results:  number;
    metadata: Metadata;
  data: categoryproduct;
}

export interface categoryproduct {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface Metadata {
    currentPage:   number;
    numberOfPages: number;
    limit:         number;
}
