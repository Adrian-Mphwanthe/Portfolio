
import { useState, useEffect } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Image, 
  HStack, 
  VStack, 
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Badge,
  Avatar,
  Wrap,
  WrapItem,
  Button,
  Tooltip,
  Divider,
  chakra,
  Circle
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaRegClock, 
  FaRegBookmark, 
  FaRegEye, 
  FaShare, 
  FaLinkedin, 
  FaTwitter, 
  FaFacebook 
} from 'react-icons/fa';
import { 
  MdOutlineCategory, 
  MdDateRange, 
  MdArrowBack, 
  MdBookmarkAdd,
  MdOutlineArticle
} from 'react-icons/md';

import BreadcrumbNav from '../../../components/Breadcrumb';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionImage = motion(Image);
const MotionBadge = motion(Badge);

const BlogPostHero = ({ breadcrumbItems, pageTitle, post }) => {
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
  
  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };
  
  // Calculate estimated reading time
  const calculateReadingTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
  };
  
  const readingTime = calculateReadingTime(post.content || '');

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Breadcrumb Navigation */}
        <MotionBox 
          variants={itemVariants} 
          // mb={4}
        >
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
          
          {/* Back to Blog Button */}
          <MotionBox
            position="absolute"
            top={4}
            left={4}
            zIndex="2"
            variants={itemVariants}
          >
            <Button
              as={RouterLink}
              to="/blog"
              size="sm"
              leftIcon={<MdArrowBack />}
              bg={useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)")}
              color={useColorModeValue("gray.700", "gray.200")}
              backdropFilter="blur(8px)"
              boxShadow="md"
              borderRadius="full"
              _hover={{
                transform: 'translateY(-2px)',
                boxShadow: 'lg'
              }}
            >
              Back to Blog
            </Button>
          </MotionBox>
          
          {/* Featured Image with Overlay */}
          <Box position="relative" height={{ base: "300px", md: "400px" }} overflow="hidden">
            <MotionImage
              src={post.imageUrl}
              alt={post.title}
              objectFit="cover"
              width="100%"
              height="100%"
              variants={imageVariants}
            />
            
            {/* Gradient Overlay */}
            <Box
              position="absolute"
              top="0"
              left="0"
              right="0"
              bottom="0"
              bgGradient="linear(to-b, transparent 50%, rgba(0,0,0,0.8) 100%)"
              zIndex="1"
            />
            
            {/* Category Badge */}
            <MotionBadge
              position="absolute"
              top={4}
              right={4}
              zIndex="2"
              bg={useColorModeValue("rgba(255, 255, 255, 0.85)", "rgba(26, 32, 44, 0.85)")}
              color={useColorModeValue("blue.600", "blue.300")}
              fontSize="sm"
              fontWeight="medium"
              px={3}
              py={1}
              borderRadius="full"
              backdropFilter="blur(8px)"
              boxShadow="md"
              display="flex"
              alignItems="center"
              variants={itemVariants}
            >
              <Icon as={MdOutlineCategory} mr={1} />
              {post.category}
            </MotionBadge>
            
            {/* Post Title and Excerpt - Positioned over the image */}
            <VStack
              position="absolute"
              bottom={0}
              left={0}
              right={0}
              p={{ base: 6, md: 8 }}
              align="start"
              spacing={3}
              zIndex="2"
            >
              <MotionHeading
                as="h1"
                fontSize={{ base: "2xl", md: "4xl" }}
                fontWeight="bold"
                color="white"
                textShadow="0px 2px 4px rgba(0,0,0,0.3)"
                variants={itemVariants}
              >
                {post.title}
              </MotionHeading>
              
              <MotionText
                fontSize={{ base: "md", md: "lg" }}
                color="whiteAlpha.900"
                textShadow="0px 1px 3px rgba(0,0,0,0.3)"
                maxWidth="container.md"
                variants={itemVariants}
              >
                {post.excerpt}
              </MotionText>
            </VStack>
          </Box>
          
          {/* Post Metadata Section */}
          <MotionFlex
            p={6}
            justify="space-between"
            align="center"
            wrap="wrap"
            gap={4}
            bg={useColorModeValue("white", "gray.800")}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            {/* Author and Date Info */}
            <HStack spacing={4}>
              <Avatar 
                size="md" 
                name="Adrian Mphwanthe" 
                src="/path-to-avatar.jpg" 
                bg={useColorModeValue("blue.500", "blue.400")}
                borderWidth="2px"
                borderColor={useColorModeValue("white", "gray.800")}
                boxShadow="md"
              />
              
              <VStack spacing={0} align="start">
                <Text
                  fontWeight="medium"
                  fontSize="md"
                  color={useColorModeValue("gray.800", "white")}
                >
                  Adrian Mphwanthe
                </Text>
                
                <HStack spacing={4} mt={1}>
                  <HStack spacing={1} fontSize="xs" color={useColorModeValue("gray.600", "gray.400")}>
                    <Icon as={MdDateRange} />
                    <Text>{post.date}</Text>
                  </HStack>
                  
                  <HStack spacing={1} fontSize="xs" color={useColorModeValue("gray.600", "gray.400")}>
                    <Icon as={FaRegClock} />
                    <Text>{readingTime} min read</Text>
                  </HStack>
                </HStack>
              </VStack>
            </HStack>
            
            {/* Action Buttons */}
            <HStack spacing={3}>
              <Tooltip label="Bookmark this article" placement="top">
                <Button
                  leftIcon={<Icon as={MdBookmarkAdd} />}
                  variant="outline"
                  size="sm"
                  borderRadius="full"
                  borderColor={useColorModeValue("gray.200", "gray.600")}
                  color={useColorModeValue("gray.700", "gray.300")}
                  _hover={{
                    bg: useColorModeValue("gray.50", "gray.700"),
                    transform: 'translateY(-2px)',
                    boxShadow: 'sm'
                  }}
                >
                  Save
                </Button>
              </Tooltip>
              
              <Divider orientation="vertical" height="24px" />
              
              {/* Social Share Buttons */}
              <HStack spacing={2}>
                <Tooltip label="Share on Twitter" placement="top">
                  <Circle
                    as="button"
                    size="32px"
                    bg={useColorModeValue("gray.100", "gray.700")}
                    color={useColorModeValue("blue.500", "blue.300")}
                    _hover={{
                      bg: useColorModeValue("blue.50", "blue.800"),
                      transform: 'translateY(-2px)',
                      boxShadow: 'sm'
                    }}
                    transition="all 0.2s"
                  >
                    <Icon as={FaTwitter} boxSize={4} />
                  </Circle>
                </Tooltip>
                
                <Tooltip label="Share on LinkedIn" placement="top">
                  <Circle
                    as="button"
                    size="32px"
                    bg={useColorModeValue("gray.100", "gray.700")}
                    color={useColorModeValue("blue.700", "blue.300")}
                    _hover={{
                      bg: useColorModeValue("blue.50", "blue.800"),
                      transform: 'translateY(-2px)',
                      boxShadow: 'sm'
                    }}
                    transition="all 0.2s"
                  >
                    <Icon as={FaLinkedin} boxSize={4} />
                  </Circle>
                </Tooltip>
                
                <Tooltip label="Share on Facebook" placement="top">
                  <Circle
                    as="button"
                    size="32px"
                    bg={useColorModeValue("gray.100", "gray.700")}
                    color={useColorModeValue("blue.600", "blue.300")}
                    _hover={{
                      bg: useColorModeValue("blue.50", "blue.800"),
                      transform: 'translateY(-2px)',
                      boxShadow: 'sm'
                    }}
                    transition="all 0.2s"
                  >
                    <Icon as={FaFacebook} boxSize={4} />
                  </Circle>
                </Tooltip>
              </HStack>
            </HStack>
          </MotionFlex>
          
          {/* Tags Section */}
          <MotionBox
            px={6}
            py={4}
            bg={useColorModeValue("gray.50", "gray.900")}
            borderTopWidth="1px"
            borderColor={glassBorder}
            variants={itemVariants}
          >
            <Wrap spacing={2}>
              {post.tags.map((tag, index) => (
                <WrapItem key={index}>
                  <Badge
                    px={3}
                    py={1}
                    borderRadius="full"
                    bg={useColorModeValue("white", "gray.800")}
                    color={useColorModeValue("blue.600", "blue.300")}
                    fontWeight="medium"
                    boxShadow="sm"
                    _hover={{
                      transform: 'translateY(-1px)',
                      boxShadow: 'md',
                      bg: useColorModeValue("blue.50", "blue.900")
                    }}
                    cursor="pointer"
                    transition="all 0.2s"
                  >
                    #{tag}
                  </Badge>
                </WrapItem>
              ))}
            </Wrap>
          </MotionBox>
        </MotionBox>
        
        {/* Related Articles Preview - Optional */}
        <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="md"
          position="relative"
          variants={itemVariants}
          p={6}
          // mb={8}
        >
          <Flex 
            justify="space-between" 
            align="center" 
            // mb={2}
          >
            <HStack spacing={3}>
              <Circle
                size="36px"
                bg={useColorModeValue("purple.50", "purple.900")}
                color={useColorModeValue("purple.500", "purple.300")}
              >
                <Icon as={MdOutlineArticle} boxSize={4} />
              </Circle>
              
              <Heading
                as="h3"
                fontSize="lg"
                fontWeight="600"
                color={useColorModeValue("gray.800", "white")}
              >
                Article Information
              </Heading>
            </HStack>
          </Flex>
          
          <Flex 
            direction={{ base: "column", md: "row" }}
            gap={6}
          >
            <VStack align="start" spacing={3} flex="1">
              <Text
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.300")}
              >
                About this article
              </Text>
              
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.400")}
              >
                This article explores {post.title.toLowerCase()} with practical insights and expert analysis. 
                Whether you're a beginner or experienced professional, you'll find valuable information to 
                enhance your understanding of this topic.
              </Text>
              
              <HStack spacing={4} mt={2}>
                <HStack spacing={1} fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
                  <Icon as={FaRegEye} />
                  <Text>324 views</Text>
                </HStack>
                
                <HStack spacing={1} fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
                  <Icon as={FaRegBookmark} />
                  <Text>28 saves</Text>
                </HStack>
              </HStack>
            </VStack>
            
            <Divider orientation={{ base: "horizontal", md: "vertical" }} />
            
            <VStack align="start" spacing={3} flex="1">
              <Text
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.300")}
              >
                Key topics covered
              </Text>
              
              <Wrap spacing={2}>
                {['Software Development', 'Best Practices', 'Technology Trends', 'Innovation'].map((topic, index) => (
                  <WrapItem key={index}>
                    <Badge
                      px={2}
                      py={1}
                      borderRadius="md"
                      bg={useColorModeValue("gray.100", "gray.700")}
                      color={useColorModeValue("gray.700", "gray.300")}
                      fontWeight="medium"
                    >
                      {topic}
                    </Badge>
                  </WrapItem>
                ))}
              </Wrap>
              
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.400")}
                mt={2}
              >
                Last updated: {post.date}
              </Text>
            </VStack>
          </Flex>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default BlogPostHero;