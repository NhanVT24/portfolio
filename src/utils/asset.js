/**
 * Ghép đường dẫn file trong /public với BASE_URL của Vite.
 * - Vercel / Netlify: BASE_URL = '/'
 * - GitHub Pages:     BASE_URL = '/<ten-repo>/'
 */
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
