import { lazy } from 'react';
import { ROUTES } from '../constants/routes';

/**
 * Code splitting theo route: mỗi trang là một chunk riêng.
 * Giữ lại hàm import để có thể prefetch khi hover link / khi trình duyệt rảnh.
 */
const loaders = {
  [ROUTES.HOME]: () => import('../pages/Home'),
  [ROUTES.RESUME]: () => import('../pages/Resume'),
  [ROUTES.SKILLS]: () => import('../pages/Skills'),
  [ROUTES.PROJECTS]: () => import('../pages/Projects'),
  [ROUTES.PROJECT_DETAIL]: () => import('../pages/ProjectDetail'),
  [ROUTES.CONTACT]: () => import('../pages/Contact'),
  notFound: () => import('../pages/NotFound'),
};

export const pages = {
  Home: lazy(loaders[ROUTES.HOME]),
  Resume: lazy(loaders[ROUTES.RESUME]),
  Skills: lazy(loaders[ROUTES.SKILLS]),
  Projects: lazy(loaders[ROUTES.PROJECTS]),
  ProjectDetail: lazy(loaders[ROUTES.PROJECT_DETAIL]),
  Contact: lazy(loaders[ROUTES.CONTACT]),
  NotFound: lazy(loaders.notFound),
};

export const prefetchPage = (path) => loaders[path]?.();

export const prefetchAllPages = () => Object.values(loaders).forEach((load) => load());
