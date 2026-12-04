export type Category = {
    id:number
    name:string,
    slug:string,
    count?:string
}

export type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string;
  publishedAt: string | null;
  category: Category;
  author:{name:string | null}
};

export type Paginated<T> = {
    data:T[]
    page:number
    limit:number,
    total:number
}

export type HeroSilder = Pick<Post,  "coverImage" | "excerpt" | "category" |"title" | "slug">

export type PostCardProp = Pick<Post,  "slug" | "title" | "coverImage" | "publishedAt" | "author" >

// export type 