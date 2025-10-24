import { 
  Box, 
  useColorModeValue,
  useBreakpointValue,
  Container,
  Grid,
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTopButton from '../components/BackToTopButton';

// Create a motion component for page transitions
const MotionBox = motion(Box);

// Grid lines component
const GridLines = () => {
  const lineColor = useColorModeValue('rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.05)');
  
  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      right="0"
      bottom="0"
      zIndex="0"
      pointerEvents="none"
      h="110%"
      w="110%"
    >
      {/* Vertical lines */}
      <Grid
        templateColumns="repeat(12, 1fr)"
        h="110%"
        w="110%"
        position="relative"
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <Box
            key={`vline-${i}`}
            position="absolute"
            left={`${(i / 47) * 100}%`}
            top="0"
            bottom="0"
            w="1px"
            bg={lineColor}
            opacity={i % 3 === 0 ? 0.4 : 0.2}
          />
        ))}
      </Grid>
      
      {/* Horizontal lines */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        // maxW="container.xl"
        // mx="auto"
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <Box
            key={`hline-${i}`}
            position="absolute"
            left="0"
            right="0"
            top={`${(i / 47) * 100}%`}
            h="1px"
            bg={lineColor}
            opacity={i % 5 === 0 ? 0.4 : 0.195}
          />
        ))}
      </Box>
    </Box>
  );
};


const BackgroundOrbs = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const orbSize = useBreakpointValue({ base: "150px", md: "250px", lg: "300px" });
  
  return (
    <Box 
      position="fixed" 
      top="0" 
      left="0" 
      right="0" 
      bottom="0" 
      zIndex="0" 
      overflow="hidden"
    >
      {/* Primary orb */}
      <MotionBox
        position="absolute"
        width={orbSize}
        height={orbSize}
        borderRadius="full"
        bg={useColorModeValue("blue.400", "blue.600")}
        filter="blur(70px)"
        opacity={useColorModeValue("0.5", "0.3")}
        animate={{
          x: ["-10%", "10%", "-10%"],
          y: ["10%", "30%", "10%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        top="15%"
        left="30%"
      />
      
      {/* Secondary orb */}
      <MotionBox
        position="absolute"
        width={orbSize}
        height={orbSize}
        borderRadius="full"
        bg={useColorModeValue("purple.400", "purple.600")}
        filter="blur(70px)"
        opacity={useColorModeValue("0.5", "0.3")}
        animate={{
          x: ["10%", "-10%", "10%"],
          y: ["20%", "0%", "20%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        bottom="15%"
        right="30%"
      />
      
      {/* Accent orb */}
      <MotionBox
        position="absolute"
        width={isMobile ? "100px" : "200px"}
        height={isMobile ? "100px" : "200px"}
        borderRadius="full"
        bg={useColorModeValue("teal.400", "teal.600")}
        filter="blur(60px)"
        opacity={useColorModeValue("0.4", "0.2")}
        animate={{
          x: ["5%", "-5%", "5%"],
          y: ["-10%", "10%", "-10%"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        top="60%"
        left="20%"
      />
    </Box>
  );
};


const MainLayout = ({ children, ...props }) => {
  const location = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Box
      position="relative"
      minHeight="100vh"
      {...props}
    >
      {/* Background Decorative Orbits and Grid lines */}
      <BackgroundOrbs />
      
      <GridLines />

      {/* Main content */}
      <Box
        position="relative"
        zIndex="3"
        minHeight="100vh"
        display="flex"
        flexDirection="column"
      >
        <Header />
        
        <Box
          display="flex"
          flexDirection="column"
          position="relative"
        >
          <AnimatePresence mode="wait">
            <MotionBox
              key={location.pathname}
              initial="initial"
              animate="animate"
              exit="exit"
              flex="1"
            >
              {children}
            </MotionBox>
          </AnimatePresence>
        </Box>
        
        <Footer />
      </Box>
      
      <BackToTopButton />
    </Box>
  );
};

export default MainLayout;