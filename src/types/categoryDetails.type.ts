export interface categorydetails {
    data: product;
}

export interface product {
    _id:       string;
    name:      string;
    slug:      string;
    image:     string;
    createdAt: Date;
    updatedAt: Date;
    __v:       number;
}
