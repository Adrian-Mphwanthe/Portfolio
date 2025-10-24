import { useState, useEffect } from 'react';
import {
  Box,
  Text,
  Button,
  VStack,
  HStack,
  useColorModeValue,
  Icon,
  Heading,
  Flex,
  Badge,
  Circle,
  Divider,
  Container,
  Tooltip,
  useBreakpointValue
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { 
  MdAddCircle, 
  MdOutlineRocketLaunch, 
  MdOutlineLightbulb, 
  MdOutlineHandshake,
  MdArrowForward
} from 'react-icons/md';
import { 
  FaCode, 
  FaLaptopCode, 
  FaNetworkWired 
} from 'react-icons/fa';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

// Service offerings
const serviceOfferings = [
  { 
    name: "Software Development", 
    icon: FaCode, 
    description: "Custom applications tailored to your specific needs",
    color: "blue"
  },
  { 
    name: "System Architecture", 
    icon: FaLaptopCode, 
    description: "Scalable and robust technical infrastructure design",
    color: "purple"
  },
  { 
    name: "Network Solutions", 
    icon: FaNetworkWired, 
    description: "Secure and efficient network implementation",
    color: "green"
  }
];

export const ProjectCTA = (props) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  
  // Animate when in view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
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
    "linear(to-r, cyan.400, blue.500, purple.600)", 
    "linear(to-r, cyan.300, blue.400, purple.500)"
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
  
  // Responsive layout adjustments
  const isSmallScreen = useBreakpointValue({ base: true, md: false });

  return (
    <Box w="100%" >
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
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
            top="-100px"
            right="-100px"
            width="300px"
            height="300px"
            borderRadius="full"
            bg="blue.400"
            opacity="0.1"
            filter="blur(70px)"
            zIndex="0"
          />
          
          <Box
            position="absolute"
            bottom="-80px"
            left="-80px"
            width="250px"
            height="250px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(60px)"
            zIndex="0"
          />
          
          {/* Main content */}
          <Flex 
            direction={{ base: "column", lg: "row" }}
            position="relative"
            zIndex="1"
          >
            {/* Left section - CTA content */}
            <Box
              width={{ base: "100%", lg: "60%" }}
              p={{ base: 8, md: 10 }}
              bg={cardBg}
              backdropFilter="blur(10px)"
            >
              <VStack 
                spacing={6} 
                align={{ base: "center", md: "start" }}
                textAlign={{ base: "center", md: "left" }}
              >
                <MotionBadge
                  colorScheme="blue"
                  variant="subtle"
                  px={3}
                  py={1}
                  borderRadius="full"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  fontSize="xs"
                  variants={itemVariants}
                >
                  Let's Collaborate
                </MotionBadge>
                
                <MotionHeading 
                  as="h2" 
                  fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
                  fontWeight="bold"
                  bgGradient={accentGradient}
                  bgClip="text"
                  lineHeight="1.2"
                  variants={itemVariants}
                >
                  Ready to Build Something Extraordinary?
                </MotionHeading>
                
                <MotionText 
                  fontSize={{ base: "md", md: "lg" }}
                  color={useColorModeValue("gray.600", "gray.300")}
                  maxW="xl"
                  variants={itemVariants}
                >
                  Let's collaborate and turn your ideas into reality. Whether you need a cutting-edge software solution, robust system architecture, or strategic business guidance, I'm here to help transform your vision into success.
                </MotionText>
                
                <HStack spacing={4} pt={2}>
                  <MotionBox variants={itemVariants}>
                    <Button
                      as={RouterLink}
                      to="/contact"
                      leftIcon={<Icon as={MdAddCircle} boxSize={6}/>}
                      rightIcon={<Icon as={MdArrowForward} boxSize={5}/>}
                      colorScheme="blue"
                      size="lg"
                      fontWeight="600"
                      fontSize="md"
                      textTransform="uppercase"
                      borderRadius="full"
                      boxShadow="lg"
                      px={8}
                      py={7}
                      bgGradient="linear(to-r, blue.500, purple.600)" 
                      _hover={{
                        bgGradient: "linear(to-r, blue.400, purple.500)",
                        transform: 'translateY(-2px)',
                        boxShadow: '2xl'
                      }}
                    >
                      Start a Project
                    </Button>
                  </MotionBox>
                </HStack>
                
                {/* Process steps */}
                <MotionBox
                  width="full"
                  mt={8}
                  variants={itemVariants}
                >
                  <Flex 
                    direction={{ base: "column", sm: "row" }}
                    justify="space-between"
                    align="center"
                    width="full"
                    mt={4}
                    gap={6}
                  >
                    <VStack spacing={2} align={{ base: "center", md: "start" }}>
                      <MotionCircle
                        size="50px"
                        bg={useColorModeValue("blue.50", "blue.900")}
                        color={useColorModeValue("blue.500", "blue.300")}
                        borderWidth="1px"
                        borderColor={useColorModeValue("blue.100", "blue.700")}
                        boxShadow="sm"
                        variants={circleVariants}
                      >
                        <Icon as={MdOutlineLightbulb} boxSize={6} />
                      </MotionCircle>
                      <Text
                        fontWeight="medium"
                        fontSize="sm"
                        color={useColorModeValue("gray.700", "gray.200")}
                      >
                        1. Ideation
                      </Text>
                    </VStack>
                    
                    {!isSmallScreen && (
                      <Divider 
                        orientation="horizontal" 
                        width="60px" 
                        borderColor={useColorModeValue("gray.300", "gray.600")} 
                      />
                    )}
                    
                    <VStack spacing={2} align={{ base: "center", md: "start" }}>
                      <MotionCircle
                        size="50px"
                        bg={useColorModeValue("purple.50", "purple.900")}
                        color={useColorModeValue("purple.500", "purple.300")}
                        borderWidth="1px"
                        borderColor={useColorModeValue("purple.100", "purple.700")}
                        boxShadow="sm"
                        variants={circleVariants}
                      >
                        <Icon as={MdOutlineRocketLaunch} boxSize={6} />
                      </MotionCircle>
                      <Text
                        fontWeight="medium"
                        fontSize="sm"
                        color={useColorModeValue("gray.700", "gray.200")}
                      >
                        2. Development
                      </Text>
                    </VStack>
                    
                    {!isSmallScreen && (
                      <Divider 
                        orientation="horizontal" 
                        width="60px" 
                        borderColor={useColorModeValue("gray.300", "gray.600")} 
                      />
                    )}
                    
                    <VStack spacing={2} align={{ base: "center", md: "start" }}>
                      <MotionCircle
                        size="50px"
                        bg={useColorModeValue("green.50", "green.900")}
                        color={useColorModeValue("green.500", "green.300")}
                        borderWidth="1px"
                        borderColor={useColorModeValue("green.100", "green.700")}
                        boxShadow="sm"
                        variants={circleVariants}
                      >
                        <Icon as={MdOutlineHandshake} boxSize={6} />
                      </MotionCircle>
                      <Text
                        fontWeight="medium"
                        fontSize="sm"
                        color={useColorModeValue("gray.700", "gray.200")}
                      >
                        3. Delivery
                      </Text>
                    </VStack>
                  </Flex>
                </MotionBox>
              </VStack>
            </Box>
            
            {/* Right section - Services */}
            <Box
              width={{ base: "100%", lg: "40%" }}
              p={{ base: 8, md: 10 }}
              bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.8)")}
              backdropFilter="blur(10px)"
              borderLeftWidth={{ base: 0, lg: "1px" }}
              borderTopWidth={{ base: "1px", lg: 0 }}
              borderColor={glassBorder}
            >
              <VStack spacing={6} align="stretch">
                <MotionHeading
                  as="h3"
                  fontSize="xl"
                  fontWeight="600"
                  color={useColorModeValue("gray.700", "gray.200")}
                  variants={itemVariants}
                >
                  Services Offered
                </MotionHeading>
                
                <Divider borderColor={glassBorder} />
                
                <VStack spacing={4} align="stretch">
                  {serviceOfferings.map((service, index) => (
                    <MotionFlex
                      key={index}
                      align="center"
                      bg={useColorModeValue(`${service.color}.50`, `${service.color}.900`)}
                      color={useColorModeValue(`${service.color}.600`, `${service.color}.200`)}
                      p={4}
                      borderRadius="lg"
                      borderWidth="1px"
                      borderColor={useColorModeValue(`${service.color}.100`, `${service.color}.700`)}
                      boxShadow="sm"
                      transition="all 0.3s"
                      _hover={{
                        transform: 'translateY(-2px)',
                        boxShadow: 'md'
                      }}
                      variants={itemVariants}
                      custom={index}
                    >
                      <MotionCircle
                        size="40px"
                        bg={useColorModeValue("white", `${service.color}.800`)}
                        color={useColorModeValue(`${service.color}.500`, `${service.color}.300`)}
                        mr={4}
                        variants={circleVariants}
                        custom={index}
                        animate={index === 0 ? floatAnimation : {}}
                      >
                        <Icon as={service.icon} boxSize={5} />
                      </MotionCircle>
                      
                      <Box>
                        <Text
                          fontSize="md"
                          fontWeight="medium"
                        >
                          {service.name}
                        </Text>
                        <Text
                          fontSize="sm"
                          opacity={0.9}
                          >
                          {service.description}
                        </Text>
                      </Box>
                    </MotionFlex>
                  ))}
                </VStack>
                
                <MotionBox
                  mt={4}
                  p={4}
                  borderRadius="lg"
                  bg={useColorModeValue("white", "gray.700")}
                  borderWidth="1px"
                  borderColor={glassBorder}
                  boxShadow="sm"
                  variants={itemVariants}
                >
                  <VStack spacing={2} align="start">
                    <Text
                      fontSize="sm"
                      fontWeight="medium"
                      color={useColorModeValue("gray.700", "gray.200")}
                    >
                      Looking for something specific?
                    </Text>
                    <Text
                      fontSize="sm"
                      color={useColorModeValue("gray.600", "gray.400")}
                    >
                      Contact me to discuss custom solutions tailored to your unique requirements.
                    </Text>
                    <Tooltip label="View all services" placement="top">
                      <Button
                        as={RouterLink}
                        to="/about"
                        variant="link"
                        size="sm"
                        colorScheme="blue"
                        rightIcon={<MdArrowForward />}
                        mt={1}
                      >
                        Learn more about my expertise
                      </Button>
                    </Tooltip>
                  </VStack>
                </MotionBox>
              </VStack>
            </Box>
          </Flex>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ProjectCTA;