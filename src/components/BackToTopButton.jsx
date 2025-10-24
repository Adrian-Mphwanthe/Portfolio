import { useState, useEffect } from 'react';
import { Box, IconButton, useColorModeValue, Text, VStack } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoArrowUpOutline } from 'react-icons/io5';
import { TbArrowBarToUp } from 'react-icons/tb';

const MotionBox = motion(Box);

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleVisibility = () => {
    // Calculate scroll progress percentage
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / docHeight;
    setScrollProgress(progress);

    // Show button after scrolling down 300px
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  // Colors
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const iconColor = useColorModeValue('blue.600', 'blue.300');
  const progressColor = useColorModeValue('blue.500', 'blue.300');
  
  return (
    <AnimatePresence>
      {isVisible && (
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          position="fixed"
          bottom="6"
          right="6"
          zIndex="docked"
        >
          <VStack spacing={0}>
            <MotionBox
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              position="relative"
            >
              {/* Circular progress indicator */}
              <Box
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
                borderRadius="full"
                background={`conic-gradient(${progressColor} ${scrollProgress * 100}%, transparent 0)`}
                opacity="0.8"
              />
              
              <IconButton
                onClick={scrollToTop}
                icon={<TbArrowBarToUp size="20px" />} // {<IoArrowUpOutline size="20px" />}
                color={iconColor}
                size="lg"
                rounded="full"
                boxShadow="lg"
                borderWidth="1px"
                borderColor={borderColor}
                bg={bgColor}
                aria-label="Back to top"
                _hover={{
                  transform: 'translateY(-2px)',
                  boxShadow: 'xl',
                }}
                _active={{
                  transform: 'translateY(0)',
                }}
                transition="all 0.2s"
                zIndex="1"
              />
            </MotionBox>
            
            <MotionBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Text
                fontSize="xs"
                fontWeight="medium"
                color={useColorModeValue('gray.600', 'gray.400')}
                mt={1}
              >
                TOP
              </Text>
            </MotionBox>
          </VStack>
        </MotionBox>
      )}
    </AnimatePresence>
  );
};

export default BackToTopButton;