import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import routes from './index';

// Hook to update document title and meta based on current route
export const useRouteMetadata = () => {
  const location = useLocation();
  const params = useParams();
  
  useEffect(() => {
    // Find the current route configuration
    const currentRoute = routes.find(route => {
      // Convert route path to regex to match dynamic routes
      const pathRegex = new RegExp(
        `^${route.path.replace(/:\w+/g, '([^/]+)')}$`
      );
      return pathRegex.test(location.pathname);
    });
    
    if (currentRoute?.meta) {
      // Update document title
      let title = currentRoute.meta.title;
      
      // Handle dynamic titles for routes with params
      if (params && Object.keys(params).length > 0) {
        // Replace params in title if needed
        // Example: "Project: {id}" -> "Project: project-name"
        Object.entries(params).forEach(([key, value]) => {
          if (title.includes(`{${key}}`)) {
            title = title.replace(`{${key}}`, value);
          }
        });
      }
      
      document.title = `${title} | Portfolio`;
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription && currentRoute.meta.description) {
        metaDescription.setAttribute('content', currentRoute.meta.description);
      }
    }
  }, [location, params]);
};

// Function to get route by path
export const getRouteByPath = (path) => {
  return routes.find(route => route.path === path);
};

// Function to check if a route requires authentication
export const routeRequiresAuth = (path) => {
  const route = getRouteByPath(path);
  return route?.meta?.requiresAuth || false;
};

// Function to get transition key for a route
export const getRouteTransitionKey = (path) => {
  const route = getRouteByPath(path);
  return route?.meta?.transitionKey || path;
};
