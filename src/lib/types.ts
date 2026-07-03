export interface Article {
  title: string;
  link: string;
  pubDate: string;
  description?: string;
  thumbnail?: string;
  categories: string[];
}

export interface Skill {
  name: string;
  category: 'accessibility' | 'frontend' | 'ai' | 'tools';
  detail?: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  caseStudy?: string; // slug into content/case-studies
}
