import { 
  Box, 
  HStack, 
  Heading, 
  Text, 
  VStack,
  Button, 
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Circle,
  SimpleGrid,
  Divider,
  Badge,
  Code
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { 
  MdHome, 
  MdArrowBack, 
  MdSearch, 
  MdOutlineErrorOutline, 
  MdCode, 
  MdContactSupport 
} from 'react-icons/md';
import { 
  FaCode, 
  FaExclamationTriangle, 
  FaRegLightbulb, 
  FaProjectDiagram 
} from 'react-icons/fa';

import BreadcrumbNav from '../../../components/Breadcrumb';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionCircle = motion(Circle);
const MotionBadge = motion(Badge);

// Suggested pages for navigation
const suggestedPages = [
  { name: 'Home', path: '/', icon: MdHome, description: 'Return to the homepage' },
  { name: 'Projects', path: '/projects', icon: FaProjectDiagram, description: 'Explore my portfolio of work' },
  { name: 'About', path: '/about', icon: MdContactSupport, description: 'Learn more about me' },
  { name: 'Contact', path: '/contact', icon: MdSearch, description: 'Get in touch with me' }
];

const NotFoundContent = ({ breadcrumbItems, pageTitle }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Go back function
  const goBack = () => {
    navigate(-1);
  };
  
  // Glassmorphic styles
  const glassBg = useColorModeValue(
    "rgba(255, 255, 255, 0.7)", 
    "rgba(26, 32, 44, 0.7)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.85)", 
    "rgba(45, 55, 72, 0.85)"
  );
  const accentGradient = useColorModeValue(
    "linear(to-r, red.400, orange.400)", 
    "linear(to-r, red.300, orange.300)"
  );
  const buttonGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)", 
    "linear(to-r, blue.300, purple.400)"
  );
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };
  
  const circleVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 10 
      }
    }
  };
  
  const floatAnimation = {
    y: [0, -10, 0],
    transition: { 
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };
  
  const pulseAnimation = {
    scale: [1, 1.05, 1],
    opacity: [0.8, 1, 0.8],
    transition: { 
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse"
    }
  };

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Breadcrumb */}
        <MotionBox variants={itemVariants} mb={6}>
          <BreadcrumbNav 
            items={breadcrumbItems} 
            pageName={pageTitle} 
          />
        </MotionBox>
        
        {/* Main content */}
        <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="lg"
          position="relative"
          variants={itemVariants}
        >
          {/* Decorative elements */}
          <Box
            position="absolute"
            top="-80px"
            right="-80px"
            width="250px"
            height="250px"
            borderRadius="full"
            bg="orange.400"
            opacity="0.1"
            filter="blur(60px)"
            zIndex="0"
          />
          
          <Box
            position="absolute"
            bottom="-60px"
            left="-60px"
            width="200px"
            height="200px"
            borderRadius="full"
            bg="red.500"
            opacity="0.1"
            filter="blur(50px)"
            zIndex="0"
          />
          
          <Flex 
            direction={{ base: "column", md: "row" }}
            position="relative"
            zIndex="1"
          >
            {/* Left section - Error information */}
            <MotionBox
              flex="1"
              p={{ base: 6, md: 8 }}
              variants={itemVariants}
            >
              <VStack 
                align={{ base: "center", md: "flex-start" }}
                spacing={6}
                maxW="xl"
              >
                <MotionBadge
                  colorScheme="red"
                  variant="subtle"
                  px={3}
                  py={1}
                  borderRadius="full"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  fontSize="xs"
                  variants={itemVariants}
                >
                  Error 404
                </MotionBadge>
                
                <MotionHeading
                  as="h1"
                  fontSize={{ base: "3xl", md: "4xl" }}
                  fontWeight="bold"
                  bgGradient={accentGradient}
                  bgClip="text"
                  variants={itemVariants}
                  textAlign={{ base: "center", md: "left" }}
                >
                  Page Not Found
                </MotionHeading>
                
                <MotionFlex
                  variants={itemVariants}
                  align="center"
                  mb={2}
                >
                  <MotionCircle
                    size={{ base: "80px", md: "100px" }}
                    bg={useColorModeValue("red.50", "red.900")}
                    color={useColorModeValue("red.500", "red.300")}
                    variants={circleVariants}
                    animate={floatAnimation}
                    mr={6}
                    display={{ base: "none", md: "flex" }}
                  >
                    <Icon as={FaExclamationTriangle} boxSize={10} />
                  </MotionCircle>
                  
                  <MotionText
                    fontSize={{ base: "md", md: "lg" }}
                    color={useColorModeValue("gray.600", "gray.300")}
                    variants={itemVariants}
                    textAlign={{ base: "center", md: "left" }}
                  >
                    Oops! It seems like you've ventured into uncharted territory. The page you're looking for doesn't exist or may have been moved.
                  </MotionText>
                </MotionFlex>
                
                <MotionBox
                  variants={itemVariants}
                  w="full"
                  bg={useColorModeValue("gray.50", "gray.800")}
                  p={4}
                  borderRadius="md"
                  borderWidth="1px"
                  borderColor={useColorModeValue("gray.200", "gray.700")}
                >
                  <Text
                    fontSize="sm"
                    fontWeight="medium"
                    color={useColorModeValue("gray.700", "gray.300")}
                    mb={2}
                  >
                    Technical Details:
                  </Text>
                  
                  <Code
                    p={3}
                    w="full"
                    borderRadius="md"
                    fontSize="sm"
                    bg={useColorModeValue("gray.100", "gray.900")}
                    color={useColorModeValue("gray.800", "gray.200")}
                  >
                    Error: Cannot find resource at requested URL<br />
                    Status: 404 Not Found<br />
                    Path: {window.location.pathname}
                  </Code>
                </MotionBox>
                
                <MotionBox
                  variants={itemVariants}
                  mt={4}
                  w="full"
                >
                  <Flex 
                    direction={{ base: "column", sm: "row" }}
                    gap={4}
                    justify={{ base: "center", md: "flex-start" }}
                    align="center"
                    w="full"
                  >
                    <Button
                      as={RouterLink}
                      to="/"
                      size="lg"
                      leftIcon={<Icon as={MdHome} boxSize={5} />}
                      bgGradient={buttonGradient}
                      colorScheme={"blue"}
                      _hover={{
                        bgGradient: buttonGradient,
                        opacity: 0.9,
                        transform: 'translateY(-2px)',
                        boxShadow: 'lg'
                      }}
                      borderRadius="full"
                      px={8}
                      fontSize="md"
                      fontWeight="bold"
                      boxShadow="md"
                    >
                      Go Home
                    </Button>
                    
                    <Button
                      onClick={goBack}
                      size="lg"
                      leftIcon={<Icon as={MdArrowBack} boxSize={5} />}
                      variant="outline"
                      borderWidth="2px"
                      borderColor={useColorModeValue("gray.300", "gray.600")}
                      color={useColorModeValue("gray.600", "gray.300")}
                      _hover={{
                        bg: useColorModeValue("gray.50", "rgba(255, 255, 255, 0.1)"),
                        transform: 'translateY(-2px)',
                        boxShadow: 'md'
                      }}
                      borderRadius="full"
                      px={6}
                    >
                      Go Back
                    </Button>
                  </Flex>
                </MotionBox>
              </VStack>
            </MotionBox>
            
            {/* Right section - Suggested pages */}
            <MotionBox
              bg={cardBg}
              backdropFilter="blur(10px)"
              p={{ base: 6, md: 8 }}
              borderLeftWidth={{ base: 0, md: "1px" }}
              borderTopWidth={{ base: "1px", md: 0 }}
              borderColor={glassBorder}
              width={{ base: "full", md: "40%" }}
              variants={itemVariants}
            >
              <VStack spacing={6} align="stretch">
                <MotionHeading
                  as="h3"
                  size="md"
                  color={useColorModeValue("gray.700", "gray.200")}
                  variants={itemVariants}
                  textAlign="center"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  gap={2}
                >
                  <Icon as={FaRegLightbulb} color={useColorModeValue("yellow.500", "yellow.300")} />
                  Suggested Pages
                </MotionHeading>
                
                <SimpleGrid columns={1} spacing={4}>
                  {suggestedPages.map((page, index) => (
                    <MotionBox
                      key={index}
                      as={RouterLink}
                      to={page.path}
                      bg={useColorModeValue("white", "gray.800")}
                      p={4}
                      borderRadius="lg"
                      borderWidth="1px"
                      borderColor={useColorModeValue("gray.200", "gray.700")}
                      boxShadow="sm"
                      _hover={{
                        transform: 'translateY(-2px)',
                        boxShadow: 'md',
                        borderColor: useColorModeValue("blue.200", "blue.500")
                      }}
                      transition="all 0.3s"
                      variants={itemVariants}
                      custom={index}
                    >
                      <Flex align="center">
                        <Circle
                          size="40px"
                          bg={useColorModeValue("blue.50", "blue.900")}
                          color={useColorModeValue("blue.500", "blue.300")}
                          mr={4}
                        >
                          <Icon as={page.icon} boxSize={5} />
                        </Circle>
                        
                        <Box>
                          <Text
                            fontWeight="medium"
                            color={useColorModeValue("gray.700", "gray.200")}
                          >
                            {page.name}
                          </Text>
                          <Text
                            fontSize="sm"
                            color={useColorModeValue("gray.500", "gray.400")}
                          >
                            {page.description}
                          </Text>
                        </Box>
                      </Flex>
                    </MotionBox>
                  ))}
                </SimpleGrid>
                
                <Divider />
                
                <MotionBox
                  variants={itemVariants}
                  textAlign="center"
                  bg={useColorModeValue("blue.50", "blue.900")}
                  p={4}
                  borderRadius="lg"
                  animate={pulseAnimation}
                >
                  <HStack spacing={3} justify="center">
                    <Icon 
                      as={MdCode} 
                      boxSize={5} 
                      color={useColorModeValue("blue.500", "blue.300")} 
                    />
                    <Text
                      fontWeight="medium"
                      color={useColorModeValue("blue.600", "blue.200")}
                    >
                      Looking for something specific?
                    </Text>
                  </HStack>
                  <Text
                    fontSize="sm"
                    color={useColorModeValue("gray.600", "gray.300")}
                    mt={2}
                  >
                    If you can't find what you're looking for, feel free to contact me directly.
                  </Text>
                  <Button
                    as={RouterLink}
                    to="/contact"
                    size="sm"
                    colorScheme="blue"
                    variant="outline"
                    mt={3}
                    borderRadius="full"
                  >
                    Contact Me
                  </Button>
                </MotionBox>
              </VStack>
            </MotionBox>
          </Flex>
          
          {/* Bottom section - Developer humor */}
          <MotionBox
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            p={6}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <Flex 
              direction={{ base: "column", md: "row" }} 
              justify="space-between"
              align="center"
              gap={4}
            >
              <HStack spacing={4}>
                <Icon 
                  as={FaCode} 
                  boxSize={5} 
                  color={useColorModeValue("purple.500", "purple.300")} 
                />
                <Text 
                  fontWeight="medium"
                  color={useColorModeValue("gray.700", "gray.200")}
                  fontFamily="monospace"
                >
                  while(pageNotFound) {'{'} keepExploring(); {'}'}
                </Text>
              </HStack>
              
              <HStack spacing={3}>
                <Badge 
                  colorScheme="red" 
                  variant="subtle" 
                  px={2} 
                  py={1}
                  borderRadius="full"
                >
                  404
                </Badge>
                <Badge 
                  colorScheme="gray" 
                  variant="subtle" 
                  px={2} 
                  py={1}
                  borderRadius="full"
                >
                  Page Not Found
                </Badge>
                <Badge 
                  colorScheme="blue" 
                  variant="subtle" 
                  px={2} 
                  py={1}
                  borderRadius="full"
                >
                  Try Again
                </Badge>
              </HStack>
            </Flex>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default NotFoundContent;