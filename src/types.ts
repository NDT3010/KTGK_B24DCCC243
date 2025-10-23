
export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: string;
  date: string;
}

export type Page = 'list' | 'create' | 'detail' | 'edit';

export interface RouterContextType {
  currentPage: Page;
  currentPostId: number | null;
  navigate: (page: Page, postId?: number) => void;
}