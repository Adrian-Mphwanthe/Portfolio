import { Component } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Button, 
  VStack, 
  useColorModeValue,
  Container,
  Icon,
  Flex
} from '@chakra-ui/react';
import { FiAlertTriangle } from 'react-icons/fi';

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to an error reporting service
    console.error('Application error:', error, errorInfo);
    this.setState({ errorInfo });
    
    // Here you could also send the error to your analytics service
    // Example: logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    // Clear the error state
    this.setState({ hasError: false, error: null, errorInfo: null });
    
    // Reload the application
    window.location.href = '/';
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback 
        error={this.state.error} 
        resetErrorBoundary={this.handleReset} 
      />;
    }

    return this.props.children;
  }
}

// Separate component for the error UI
const ErrorFallback = ({ error, resetErrorBoundary }) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Box 
      minH="100vh" 
      display="flex" 
      alignItems="center" 
      justifyContent="center"
      bg={useColorModeValue('gray.50', 'gray.900')}
      p={4}
    >
      <Container maxW="container.md">
        <Box 
          p={8} 
          bg={bgColor} 
          rounded="xl" 
          shadow="xl"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <VStack spacing={6} align="stretch">
            <Flex 
              bg={useColorModeValue('red.50', 'rgba(200, 30, 30, 0.1)')} 
              p={4} 
              rounded="md"
              alignItems="center"
            >
              <Icon 
                as={FiAlertTriangle} 
                color={useColorModeValue('red.500', 'red.300')} 
                boxSize={10} 
                mr={4}
              />
              <Heading size="lg" color={useColorModeValue('red.500', 'red.300')}>
                Something went wrong
              </Heading>
            </Flex>
            
            <Text fontSize="md">
              We apologize for the inconvenience. The application has encountered an unexpected error.
            </Text>
            
            <Box 
              p={4} 
              bg={useColorModeValue('blackAlpha.50', 'whiteAlpha.50')} 
              rounded="md" 
              fontSize="sm" 
              fontFamily="monospace"
              overflowX="auto"
            >
              <Text color={useColorModeValue('red.600', 'red.300')}>
                {error?.toString() || 'Unknown error'}
              </Text>
            </Box>
            
            <Button 
              colorScheme="blue" 
              size="lg" 
              onClick={resetErrorBoundary}
              w="full"
              mt={4}
            >
              Reload Application
            </Button>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
};

export default AppErrorBoundary;
