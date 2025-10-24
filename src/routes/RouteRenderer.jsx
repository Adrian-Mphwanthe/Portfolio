import { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Spinner, Center } from '@chakra-ui/react';
import routes from './index';
import { useRouteMetadata } from './RouteUtils';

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

const RouteRenderer = () => {
  const location = useLocation();
  
  // Apply route metadata effects (title, description, etc.)
  useRouteMetadata();

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes location={location} key={location.pathname}>
        {routes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={route.element}
            exact={route.exact}
          />
        ))}
      </Routes>
    </Suspense>
  );
};

export default RouteRenderer;
