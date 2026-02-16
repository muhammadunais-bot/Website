
export type Category = 'Literature' | 'Linguistics' | 'Discourse' | 'Society' | 'Stylistics';

export interface Article {
  id: string;
  title: string;
  author: string;
  date: string;
  category: Category;
  excerpt: string;
  content: string;
  imageUrl: string;
  readTime: string;
}

export interface NavItem {
  label: string;
  href: string;
}
