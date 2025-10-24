import { useState, useEffect } from 'react';
import { 
  Box, 
  HStack, 
  Heading, 
  Text, 
  VStack, 
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Badge,
  Button,
  Circle,
  Wrap,
  WrapItem,
  Divider,
  chakra
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaRss, 
  FaSearch, 
  FaCode, 
  FaLightbulb, 
  FaChartLine 
} from 'react-icons/fa';
import { 
  MdOutlineArticle, 
  MdArrowForward, 
  MdBookmark,
  MdTrendingUp
} from 'react-icons/md';

import BreadcrumbNav from '../../../components/Breadcrumb';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionVStack = motion(VStack);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);


const FaLaptopCode = (props) => (
  <Icon viewBox="0 0 640 512" {...props}>
    <path fill="currentColor" d="M255.03 261.65c6.25 6.25 16.38 6.25 22.63 0l11.31-11.31c6.25-6.25 6.25-16.38 0-22.63L253.25 192l35.71-35.72c6.25-6.25 6.25-16.38 0-22.63l-11.31-11.31c-6.25-6.25-16.38-6.25-22.63 0l-58.34 58.34c-6.25 6.25-6.25 16.38 0 22.63l58.35 58.34zm96.01-11.3l11.31 11.31c6.25 6.25 16.38 6.25 22.63 0l58.34-58.34c6.25-6.25 6.25-16.38 0-22.63l-58.34-58.34c-6.25-6.25-16.38-6.25-22.63 0l-11.31 11.31c-6.25 6.25-6.25 16.38 0 22.63L386.75 192l-35.71 35.72c-6.25 6.25-6.25 16.38 0 22.63zM624 416H381.54c-.74 19.81-14.71 32-32.74 32H288c-18.69 0-33.02-17.47-32.77-32H16c-8.8 0-16 7.2-16 16v16c0 35.2 28.8 64 64 64h512c35.2 0 64-28.8 64-64v-16c0-8.8-7.2-16-16-16zM576 48c0-26.4-21.6-48-48-48H112C85.6 0 64 21.6 64 48v336h512V48zm-64 272H128V64h384v256z" />
  </Icon>
);

// Popular blog categories
const blogCategories = [
  { name: "Development", icon: FaCode, color: "blue" },
  { name: "Innovation", icon: FaLightbulb, color: "yellow" },
  { name: "Business", icon: FaChartLine, color: "green" },
  { name: "Tech", icon: FaLaptopCode, color: "purple" }
];

// Custom FaLaptopCode icon since it wasn't imported


const BlogHero = ({ breadcrumbItems, pageTitle }) => {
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
  
  // Custom styled heading with decorative elements
  const StyledHeading = chakra(MotionHeading, {
    baseStyle: {
      position: "relative",
      display: "inline-block",
      _after: {
        content: '""',
        position: "absolute",
        bottom: "-10px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "80px",
        height: "4px",
        borderRadius: "full"
      }
    }
  });

  return (
    <Box w={'100%'}>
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
        
        {/* Main Hero Section */}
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
          mb={2}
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
            bottom="-50px"
            left="-50px"
            width="200px"
            height="200px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(60px)"
            zIndex="0"
          />
          
          {/* Content */}
          <Flex 
            direction="column"
            align="center"
            position="relative"
            zIndex="1"
            py={12}
            px={{ base: 6, md: 10 }}
          >
            {/* Top Section */}
            <MotionVStack
              align="center"
              textAlign="center"
              mb={10}
              spacing={2}
              variants={itemVariants}
            >
              <MotionBadge
                colorScheme="purple"
                variant="subtle"
                fontSize="sm"
                px={3}
                py={1}
                borderRadius="full"
                textTransform="uppercase"
                letterSpacing="wider"
                boxShadow="sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  transition: { delay: 0.2, duration: 0.3 }
                }}
              >
                Insights & Tutorials
              </MotionBadge>
              
              <StyledHeading
                as="h1"
                fontSize={{ base: "4xl", md: "5xl" }}
                fontWeight="bold"
                bgGradient={accentGradient}
                bgClip="text"
                lineHeight="1.2"
                // mb={6}
                _after={{
                  bgGradient: accentGradient
                }}
              >
                My Blog
              </StyledHeading>
              
              <MotionText
                fontSize={{ base: "lg", md: "xl" }}
                color={useColorModeValue("gray.600", "gray.300")}
                maxW="2xl"
                mx="auto"
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  transition: { delay: 0.3, duration: 0.4 }
                }}
              >
                Explore insights, tutorials, and thoughts on technology, development, and entrepreneurship.
              </MotionText>
            </MotionVStack>
            
            {/* Middle Section - Stats */}
            <MotionFlex
              justify="center"
              width="100%"
              mb={10}
              variants={itemVariants}
            >
              <Flex
                bg={useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(45, 55, 72, 0.5)")}
                backdropFilter="blur(8px)"
                borderRadius="lg"
                borderWidth="1px"
                borderColor={useColorModeValue("gray.200", "gray.700")}
                p={4}
                boxShadow="sm"
                width={{ base: "100%", md: "auto" }}
                justify="center"
              >
                <HStack spacing={{ base: 4, md: 10 }} divider={
                  <Divider 
                    orientation="vertical" 
                    height="40px" 
                    borderColor={useColorModeValue("gray.300", "gray.600")} 
                  />
                }>
                  <VStack spacing={1} px={4}>
                    <MotionHeading
                      fontSize={{ base: "2xl", md: "3xl" }}
                      fontWeight="bold"
                      color={useColorModeValue("blue.500", "blue.300")}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        transition: { delay: 0.4, duration: 0.5 }
                      }}
                    >
                      20+
                    </MotionHeading>
                    <Text 
                      fontSize="sm" 
                      fontWeight="medium"
                      color={useColorModeValue("gray.600", "gray.400")}
                    >
                      Articles
                    </Text>
                  </VStack>
                  
                  <VStack spacing={1} px={4}>
                    <MotionHeading
                      fontSize={{ base: "2xl", md: "3xl" }}
                      fontWeight="bold"
                      color={useColorModeValue("purple.500", "purple.300")}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        transition: { delay: 0.5, duration: 0.5 }
                      }}
                    >
                      4
                    </MotionHeading>
                    <Text 
                      fontSize="sm" 
                      fontWeight="medium"
                      color={useColorModeValue("gray.600", "gray.400")}
                    >
                      Categories
                    </Text>
                  </VStack>
                  
                  <VStack spacing={1} px={4}>
                    <MotionHeading
                      fontSize={{ base: "2xl", md: "3xl" }}
                      fontWeight="bold"
                      color={useColorModeValue("green.500", "green.300")}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        transition: { delay: 0.6, duration: 0.5 }
                      }}
                    >
                      Monthly
                    </MotionHeading>
                    <Text 
                      fontSize="sm" 
                      fontWeight="medium"
                      color={useColorModeValue("gray.600", "gray.400")}
                    >
                      Updates
                    </Text>
                  </VStack>
                </HStack>
              </Flex>
            </MotionFlex>
            
            {/* Bottom Section - Categories & Search */}
            <MotionFlex
              width="100%"
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "center", md: "flex-end" }}
              gap={6}
              variants={itemVariants}
            >
              {/* Categories */}
              <Box>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium" 
                  mb={3}
                  color={useColorModeValue("gray.600", "gray.400")}
                  textTransform="uppercase"
                  letterSpacing="wide"
                >
                  Popular Categories
                </Text>
                
                <Wrap spacing={3}>
                  {blogCategories.map((category, index) => (
                    <WrapItem key={index}>
                      <MotionBadge
                        display="flex"
                        alignItems="center"
                        px={3}
                        py={2}
                        borderRadius="full"
                        bg={useColorModeValue(`${category.color}.50`, `${category.color}.900`)}
                        color={useColorModeValue(`${category.color}.600`, `${category.color}.200`)}
                        fontWeight="medium"
                        boxShadow="sm"
                        borderWidth="1px"
                        borderColor={useColorModeValue(`${category.color}.100`, `${category.color}.700`)}
                        cursor="pointer"
                        _hover={{
                          transform: 'translateY(-2px)',
                          boxShadow: 'md'
                        }}
                        transition="all 0.2s"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ 
                          opacity: 1, 
                          y: 0,
                          transition: { delay: 0.3 + (index * 0.1), duration: 0.3 }
                        }}
                      >
                        <Icon as={category.icon} mr={2} boxSize={4} />
                        {category.name}
                      </MotionBadge>
                    </WrapItem>
                  ))}
                </Wrap>
              </Box>
              
              {/* Search & Subscribe */}
              {/* <HStack spacing={4}>
                <Button
                  leftIcon={<FaSearch />}
                  variant="outline"
                  colorScheme="blue"
                  size="md"
                  borderRadius="full"
                  boxShadow="sm"
                  _hover={{
                    transform: 'translateY(-2px)',
                    boxShadow: 'md'
                  }}
                >
                  Search
                </Button>
                
                <Button
                  leftIcon={<FaRss />}
                  colorScheme="blue"
                  size="md"
                  borderRadius="full"
                  bgGradient={accentGradient}
                  boxShadow="md"
                  _hover={{
                    bgGradient: accentGradient,
                    opacity: 0.9,
                    transform: 'translateY(-2px)',
                    boxShadow: 'lg'
                  }}
                >
                  Subscribe
                </Button>
              </HStack> */}
            </MotionFlex>
          </Flex>
        </MotionBox>
        
        {/* Featured Section */}
        {/* <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="md"
          position="relative"
          variants={itemVariants}
          mb={2}
          p={6}
        >
          <Flex 
            justify="space-between" 
            align="center" 
            mb={2}
          >
            <HStack>
              <MotionCircle
                size="36px"
                bg={useColorModeValue("purple.50", "purple.900")}
                color={useColorModeValue("purple.500", "purple.300")}
                initial={{ scale: 0 }}
                animate={{ 
                  scale: 1,
                  transition: { 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 15 
                  }
                }}
              >
                <Icon as={MdTrendingUp} boxSize={5} />
              </MotionCircle>
              
              <Heading
                as="h3"
                fontSize={{ base: "lg", md: "xl" }}
                fontWeight="600"
                color={useColorModeValue("gray.800", "white")}
              >
                Trending Topics
              </Heading>
            </HStack>
            
            <Button
              rightIcon={<MdArrowForward />}
              variant="ghost"
              colorScheme="blue"
              size="sm"
              _hover={{
                transform: 'translateX(2px)'
              }}
            >
              View All
            </Button>
          </Flex>
          
          <Wrap spacing={3}>
            {['Software Architecture', 'React Development', 'Entrepreneurship', 'Cloud Computing', 'AI & Machine Learning'].map((topic, index) => (
              <WrapItem key={index}>
                <MotionBadge
                  px={3}
                  py={2}
                  borderRadius="full"
                  bg={useColorModeValue("gray.100", "gray.700")}
                  color={useColorModeValue("gray.700", "gray.300")}
                  fontWeight="medium"
                  cursor="pointer"
                  _hover={{
                    bg: useColorModeValue("gray.200", "gray.600"),
                    transform: 'translateY(-1px)'
                  }}
                  transition="all 0.2s"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: 1,
                    transition: { delay: 0.5 + (index * 0.1) }
                  }}
                >
                  {topic}
                </MotionBadge>
              </WrapItem>
            ))}
          </Wrap>
        </MotionBox> */}
        
        {/* Latest Updates Banner */}
        {/* <MotionBox
          variants={itemVariants}
          position="relative"
          overflow="hidden"
        >
          <Flex
            bg={useColorModeValue("blue.50", "blue.900")}
            borderRadius="xl"
            borderWidth="1px"
            borderColor={useColorModeValue("blue.100", "blue.700")}
            p={6}
            align="center"
            justify="space-between"
            boxShadow="sm"
            position="relative"
            zIndex="1"
          >
            <Box
              position="absolute"
              top="-20px"
              right="-20px"
              width="150px"
              height="150px"
              borderRadius="full"
              bg="blue.300"
              opacity="0.1"
              filter="blur(40px)"
              zIndex="0"
            />
            
            <HStack spacing={4}>
              <Circle
                size="48px"
                bg={useColorModeValue("blue.100", "blue.800")}
                color={useColorModeValue("blue.500", "blue.300")}
              >
                <Icon as={MdOutlineArticle} boxSize={6} />
              </Circle>
              
              <VStack align="start" spacing={0}>
                <Text
                  fontWeight="medium"
                  fontSize="md"
                  color={useColorModeValue("blue.700", "blue.200")}
                >
                  Stay Updated
                </Text>
                
                <Text
                  fontSize="sm"
                  color={useColorModeValue("blue.600", "blue.300")}
                >
                  New articles are published every week with fresh insights and tutorials.
                </Text>
              </VStack>
            </HStack>
            
            <Button
              leftIcon={<MdBookmark />}
              colorScheme="blue"
              size="md"
              variant="solid"
              _hover={{
                transform: 'translateY(-2px)',
                boxShadow: 'md'
              }}
            >
              Subscribe
            </Button>
          </Flex>
        </MotionBox> */}
      </MotionBox>
    </Box>
  );
};

export default BlogHero;