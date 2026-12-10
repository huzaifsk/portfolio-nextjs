export interface BlogHeading {
  id: string;
  text: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  ogImage?: string;
  headings: BlogHeading[];
  content: string;
}
