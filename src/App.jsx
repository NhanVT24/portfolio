import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { ThemeProvider } from './context/ThemeProvider';
import { ToastProvider } from './context/ToastProvider';
import AnimatedRoutes from './routes/AnimatedRoutes';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* reducedMotion="user": tự tắt animation transform nếu người dùng bật "giảm chuyển động" */}
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <ToastProvider>
            <Layout>
              <AnimatedRoutes />
            </Layout>
          </ToastProvider>
        </ThemeProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
