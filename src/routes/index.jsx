import { lazy } from 'react';
// import { Navigate } from 'react-router-dom';

// Lazy-loaded components for better performance
// const HomePage = lazy(() => import('../pages/HomePage'));
// const AboutPage = lazy(() => import('../pages/AboutPage'));
// const ProjectsPage = lazy(() => import('../pages/ProjectsPage'));
// const ProjectDetailsPage = lazy(() => import('../pages/ProjectDetailsPage'));
// const BlogPage = lazy(() => import('../pages/BlogPage'));
// const BlogPostDetailsPage = lazy(() => import('../pages/BlogPostDetailsPage'));
// const ContactPage = lazy(() => import('../pages/ContactPage'));
// const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

// Route configuration with metadata
const routes = [
  {
    path: '/',
    element: lazy(() => import('../pages/HomePage')), // <HomePage />,
    exact: true,
    meta: {
      title: 'Home',
      description: 'Welcome to my portfolio',
      requiresAuth: false,
      transitionKey: 'home'
    }
  },
  {
    path: '/about',
    element: lazy(() => import('../pages/AboutPage')), // <AboutPage />,
    exact: true,
    meta: {
      title: 'About Me',
      description: 'Learn more about my background and skills',
      requiresAuth: false,
      transitionKey: 'about'
    }
  },
  {
    path: '/projects',
    element: lazy(() => import('../pages/ProjectsPage')), // <ProjectsPage />,
    exact: true,
    meta: {
      title: 'Projects',
      description: 'Explore my portfolio of projects',
      requiresAuth: false,
      transitionKey: 'projects'
    }
  },
  {
    path: '/projects/:id',
    element: lazy(() => import('../pages/ProjectDetailsPage')), // <ProjectDetailsPage />,
    meta: {
      title: 'Project Details',
      description: 'Detailed information about this project',
      requiresAuth: false,
      transitionKey: 'project-details'
    }
  },
  {
    path: '/blog',
    element: lazy(() => import('../pages/BlogPage')), // <BlogPage />,
    exact: true,
    meta: {
      title: 'Blog',
      description: 'Read my latest articles and thoughts',
      requiresAuth: false,
      transitionKey: 'blog'
    }
  },
  {
    path: '/blog/:id',
    element: lazy(() => import('../pages/BlogPostDetailsPage')), // <BlogPostDetailsPage />,
    meta: {
      title: 'Blog Post',
      description: 'Read this blog post',
      requiresAuth: false,
      transitionKey: 'blog-post'
    }
  },
  {
    path: '/contact',
    element: lazy(() => import('../pages/ContactPage')), // <ContactPage />,
    exact: true,
    meta: {
      title: 'Contact',
      description: 'Get in touch with me',
      requiresAuth: false,
      transitionKey: 'contact'
    }
  },
  /* // Redirect examples
  {
    path: '/portfolio',
    element: <Navigate to="/projects" replace />,
    meta: {
      isRedirect: true
    }
  },
  {
    path: '/articles',
    element: <Navigate to="/blog" replace />,
    meta: {
      isRedirect: true
    }
  }, */
  // 404 route
  {
    path: '*',
    element: lazy(() => import('../pages/NotFoundPage')), // <NotFoundPage />,
    meta: {
      title: 'Page Not Found',
      description: 'The page you are looking for does not exist',
      transitionKey: '404'
    }
  }
];

export default routes;
