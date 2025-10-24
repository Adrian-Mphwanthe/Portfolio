import { 
  Box, 
  HStack, 
  Heading, 
  Text, 
  VStack, 
  useColorModeValue,
  Container,
  Flex,
  Badge,
  Icon,
  SimpleGrid,
  Circle,
  Divider,
  Button,
  Tooltip
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaCode, 
  FaLaptopCode, 
  FaNetworkWired, 
  FaGithub, 
  FaExternalLinkAlt 
} from 'react-icons/fa';
import { 
  MdOutlineVerified, 
  MdOutlineBusinessCenter, 
  MdOutlineCategory,
  MdArrowForward,
  MdOutlineWorkspaces
} from 'react-icons/md';

import BreadcrumbNav from '../../../components/Breadcrumb';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

// Project categories
const projectCategories = [
  { name: "Web Apps", icon: FaCode, count: 8, color: "blue" },
  { name: "System Architecture", icon: FaLaptopCode, count: 5, color: "purple" },
  { name: "Business Solutions", icon: MdOutlineBusinessCenter, count: 4, color: "green" },
  { name: "Network Projects", icon: FaNetworkWired, count: 3, color: "orange" }
];

const ProjectsHero = ({ breadcrumbItems, pageTitle }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  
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

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Breadcrumb navigation */}
        <MotionBox
          // p={{ base: 4, md: 6 }}
          position="relative"
          zIndex="1"
          variants={itemVariants}
        >
          <BreadcrumbNav 
            items={breadcrumbItems} 
            pageName={pageTitle} 
          />
        </MotionBox>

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
          
          {/* Breadcrumb navigation */}
          {/* <MotionBox
            p={{ base: 4, md: 6 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <BreadcrumbNav 
              items={breadcrumbItems} 
              pageName={pageTitle} 
            />
          </MotionBox> */}
          
          {/* Hero content */}
          <MotionBox
            px={{ base: 6, md: 8 }}
            py={{ base: 8, md: 10 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <Flex 
              direction={{ base: "column", md: "row" }}
              align="center"
              justify="space-between"
              gap={8}
            >
              {/* Left column - Hero text */}
              <VStack 
                spacing={4} 
                align={{ base: "center", md: "start" }}
                textAlign={{ base: "center", md: "left" }}
                maxW={{ base: "full", md: "50%" }}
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
                  Portfolio Showcase
                </MotionBadge>
                
                <MotionHeading 
                  as="h1" 
                  fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                  fontWeight="bold"
                  bgGradient={accentGradient}
                  bgClip="text"
                  lineHeight="1.2"
                  variants={itemVariants}
                >
                  My Works & Projects
                </MotionHeading>
                
                <MotionText 
                  fontSize={{ base: "md", md: "lg" }}
                  color={useColorModeValue("gray.600", "gray.300")}
                  variants={itemVariants}
                >
                  Explore a collection of innovative solutions and creative endeavors that showcase my skills and passion for technology. Each project represents a unique challenge and learning opportunity.
                </MotionText>
                
                <HStack spacing={4} pt={2}>
                  <MotionBox variants={itemVariants}>
                    <Button
                      as={RouterLink}
                      to="/contact"
                      rightIcon={<MdArrowForward />}
                      colorScheme="blue"
                      size="md"
                      fontWeight="600"
                      bgGradient={accentGradient}
                      _hover={{
                        bgGradient: accentGradient,
                        opacity: 0.9,
                        transform: 'translateY(-2px)',
                        boxShadow: 'md'
                      }}
                    >
                      Discuss a Project
                    </Button>
                  </MotionBox>
                  
                  <MotionBox variants={itemVariants}>
                    <Button
                      as="a"
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      leftIcon={<FaGithub />}
                      variant="outline"
                      size="md"
                      borderColor={useColorModeValue("gray.300", "gray.600")}
                      _hover={{
                        bg: useColorModeValue("gray.50", "gray.700"),
                        transform: 'translateY(-2px)',
                        boxShadow: 'sm'
                      }}
                    >
                      GitHub
                    </Button>
                  </MotionBox>
                </HStack>
                
                <HStack spacing={4} pt={2}>
                  <Icon 
                    as={MdOutlineVerified} 
                    color={useColorModeValue("green.500", "green.300")} 
                    boxSize={5} 
                  />
                  <MotionText
                    fontSize="sm"
                    color={useColorModeValue("gray.600", "gray.400")}
                    variants={itemVariants}
                  >
                    All projects include detailed case studies and source code where available
                  </MotionText>
                </HStack>
              </VStack>
              
              {/* Right column - Project categories */}
              <MotionBox
                bg={cardBg}
                backdropFilter="blur(10px)"
                borderRadius="lg"
                borderWidth="1px"
                borderColor={glassBorder}
                p={6}
                boxShadow="md"
                maxW={{ base: "full", md: "40%" }}
                width="full"
                variants={itemVariants}
              >
                <VStack spacing={4} align="start">
                  <HStack>
                    <Icon 
                      as={MdOutlineCategory} 
                      boxSize={5} 
                      color={useColorModeValue("blue.500", "blue.300")} 
                    />
                    <Text
                      fontSize="lg"
                      fontWeight="medium"
                      color={useColorModeValue("gray.700", "gray.200")}
                    >
                      Project Categories
                    </Text>
                  </HStack>
                  
                  <Divider borderColor={glassBorder} />
                  
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4} width="full">
                    {projectCategories.map((category, index) => (
                      <MotionFlex
                        key={index}
                        align="center"
                        bg={useColorModeValue(`${category.color}.50`, `${category.color}.900`)}
                        color={useColorModeValue(`${category.color}.600`, `${category.color}.200`)}
                        p={3}
                        borderRadius="md"
                        borderWidth="1px"
                        borderColor={useColorModeValue(`${category.color}.100`, `${category.color}.700`)}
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
                          bg={useColorModeValue("white", `${category.color}.800`)}
                          color={useColorModeValue(`${category.color}.500`, `${category.color}.300`)}
                          mr={3}
                          variants={circleVariants}
                          custom={index}
                        >
                          <Icon as={category.icon} boxSize={4} />
                        </MotionCircle>
                        
                        <Box>
                          <Text
                            fontSize="sm"
                            fontWeight="medium"
                          >
                            {category.name}
                          </Text>
                          <Text
                            fontSize="xs"
                          >
                            {category.count} Projects
                          </Text>
                        </Box>
                      </MotionFlex>
                    ))}
                  </SimpleGrid>
                  
                  <MotionBox
                    width="full"
                    pt={2}
                    variants={itemVariants}
                  >
                    <Tooltip label="View all project categories" placement="top">
                      <Button
                        rightIcon={<MdOutlineWorkspaces />}
                        variant="ghost"
                        size="sm"
                        width="full"
                        justifyContent="space-between"
                        color={useColorModeValue("blue.600", "blue.300")}
                        _hover={{
                          bg: useColorModeValue("blue.50", "blue.900")
                        }}
                      >
                        View All Categories
                      </Button>
                    </Tooltip>
                  </MotionBox>
                </VStack>
              </MotionBox>
            </Flex>
          </MotionBox>
          
          {/* Stats section */}
          <MotionBox
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            p={{ base: 6, md: 8 }}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("blue.500", "blue.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.3, duration: 0.5 }
                  }}
                >
                  20+
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Projects Completed
                </Text>
              </VStack>
              
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("purple.500", "purple.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.4, duration: 0.5 }
                  }}
                >
                  5+
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Years Experience
                </Text>
              </VStack>
              
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("green.500", "green.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.5, duration: 0.5 }
                  }}
                >
                  10+
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Satisfied Clients
                </Text>
              </VStack>
              
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("orange.500", "orange.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.6, duration: 0.5 }
                  }}
                >
                  3
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Startups Founded
                </Text>
              </VStack>
            </SimpleGrid>
          </MotionBox>
          
          {/* Featured project banner */}
          <MotionBox
            p={{ base: 6, md: 8 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <Flex 
              direction={{ base: "column", md: "row" }}
              align="center"
              justify="space-between"
              bg={useColorModeValue("blue.50", "blue.900")}
              borderRadius="lg"
              borderWidth="1px"
              borderColor={useColorModeValue("blue.100", "blue.700")}
              p={6}
              boxShadow="sm"
              gap={4}
            >
              <HStack spacing={4}>
                <MotionCircle
                  size="50px"
                  bg={useColorModeValue("white", "blue.800")}
                  color={useColorModeValue("blue.500", "blue.300")}
                  boxShadow="sm"
                  borderWidth="1px"
                  borderColor={useColorModeValue("blue.100", "blue.700")}
                  variants={circleVariants}
                  animate={floatAnimation}
                >
                  <Icon as={FaLaptopCode} boxSize={5} />
                </MotionCircle>
                
                <VStack align={{ base: "center", md: "start" }} spacing={1}>
                  <Text
                    fontSize="sm"
                    fontWeight="medium"
                    color={useColorModeValue("blue.600", "blue.300")}
                  >
                    Featured Project
                  </Text>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    fontWeight="bold"
                    color={useColorModeValue("gray.700", "white")}
                  >
                    AI-Powered Task Manager
                  </Text>
                </VStack>
              </HStack>
              
              <Button
                as={RouterLink}
                to="/projects/1"
                rightIcon={<FaExternalLinkAlt />}
                colorScheme="blue"
                size="md"
                variant="outline"
                _hover={{
                  bg: useColorModeValue("blue.50", "blue.800"),
                  transform: 'translateY(-2px)',
                  boxShadow: 'sm'
                }}
              >
                View Case Study
              </Button>
            </Flex>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ProjectsHero;