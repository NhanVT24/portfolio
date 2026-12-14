import { Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import PageLoader from '../components/common/PageLoader';
import { ROUTES } from '../constants/routes';
import { useRouteDirection } from '../hooks/useRouteDirection';
import { scrollToTop } from '../utils/scroll';
import { pages } from './lazyPages';

const { Home, Resume, Skills, Projects, ProjectDetail, Contact, NotFound } = pages;

const withSuspense = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

/**
 * Toàn bộ routes được bọc trong <AnimatePresence mode="wait">:
 * trang cũ chạy animation `exit` xong → cuộn lên đầu → trang mới chạy `animate`.
 * `custom={direction}` cho phép hiệu ứng slide đổi chiều khi đi tới / quay lại.
 */
export default function AnimatedRoutes() {
  const location = useLocation();
  const direction = useRouteDirection(location.pathname);

  return (
    <AnimatePresence mode="wait" custom={direction} onExitComplete={scrollToTop}>
      <Routes location={location} key={location.pathname}>
        <Route path={ROUTES.HOME} element={withSuspense(<Home />)} />
        <Route path={ROUTES.RESUME} element={withSuspense(<Resume />)} />
        <Route path={ROUTES.SKILLS} element={withSuspense(<Skills />)} />
        <Route path={ROUTES.PROJECTS} element={withSuspense(<Projects />)} />
        <Route path={ROUTES.PROJECT_DETAIL} element={withSuspense(<ProjectDetail />)} />
        <Route path={ROUTES.CONTACT} element={withSuspense(<Contact />)} />
        <Route path="*" element={withSuspense(<NotFound />)} />
      </Routes>
    </AnimatePresence>
  );
}
