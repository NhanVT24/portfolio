export const ROUTES = {
  HOME: '/',
  RESUME: '/resume',
  SKILLS: '/skills',
  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:slug',
  CONTACT: '/contact',
};

export const projectPath = (slug) => `${ROUTES.PROJECTS}/${slug}`;
