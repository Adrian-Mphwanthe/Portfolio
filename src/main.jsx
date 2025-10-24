import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider, ColorModeScript } from '@chakra-ui/react';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import theme from './theme/index';
import AppErrorBoundary from './components/AppErrorBoundary';
import AppInitializer from './components/AppInitializer';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ColorModeScript initialColorMode={theme.config.initialColorMode} />
    <ChakraProvider theme={theme}>
      <AppErrorBoundary>
        <Router>
          <AppInitializer>
            <App />
          </AppInitializer>
        </Router>
      </AppErrorBoundary>
    </ChakraProvider>
  </React.StrictMode>
);