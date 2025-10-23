import { createContext } from 'react';
import { RouterContextType } from '../types';

export const RouterContext = createContext<RouterContextType>({
  currentPage: 'list',
  currentPostId: null,
  navigate: () => {}
});