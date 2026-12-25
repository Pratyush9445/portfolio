import { Theme } from '@astryxdesign/core/theme';
import { LinkProvider } from '@astryxdesign/core/Link';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { SmartLink } from './components/ui/SmartLink';
import { ThemeModeProvider, useThemeMode } from './hooks/useTheme';
import { SiteLayout } from './layouts/SiteLayout';
import { PageTransition } from './layouts/PageTransition';
import Home from './pages/Home';
import { pratyushTheme } from './styles/theme/pratyush';

const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const Article = lazy(() => import('./pages/Article'));
const Resume = lazy(() => import('./pages/Resume'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Pages() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location.pathname}>
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Article />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

function Themed() {
  const { mode } = useThemeMode();
  return (
    <Theme theme={pratyushTheme} mode={mode}>
      <LinkProvider component={SmartLink}>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <SiteLayout>
              <Pages />
            </SiteLayout>
          </MotionConfig>
        </LazyMotion>
      </LinkProvider>
    </Theme>
  );
}

export default function App() {
  return (
    <ThemeModeProvider>
      <Themed />
    </ThemeModeProvider>
  );
}
