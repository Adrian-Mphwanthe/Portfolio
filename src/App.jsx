// import MainLayout from './layouts/MainLayout';
// import RouteRenderer from './routes/RouteRenderer';

// const App = () => {
//   return (
//     <MainLayout>
//       <RouteRenderer />
//     </MainLayout>
//   );
// };

// export default App;



import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Spinner, Center } from '@chakra-ui/react';

// Layout
import MainLayout from './layouts/MainLayout';

// Lazy-loaded components for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetailsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostDetailsPage = lazy(() => import('./pages/BlogPostDetailsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Loading fallback component
const PageLoader = () => (
  <Center h="50vh">
    <Spinner 
      thickness="4px"
      speed="0.65s"
      emptyColor="gray.200"
      color="blue.500"
      size="xl"
    />
  </Center>
);

const App = () => {
  const location = useLocation();

  return (
    <MainLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPostDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
};

export default App;