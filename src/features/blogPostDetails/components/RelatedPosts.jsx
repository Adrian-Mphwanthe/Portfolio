import { useState, useEffect } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Image, 
  HStack, 
  VStack, 
  SimpleGrid,
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Badge,
  Link,
  Button,
  Tooltip,
  chakra,
  Circle,
  Tag,
  useBreakpointValue
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaRegClock, 
  FaArrowRight, 
  FaRegBookmark,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import { 
  MdOutlineArticle, 
  MdDateRange, 
  MdTrendingUp,
  MdOutlineCategory,
  MdArrowForward
} from 'react-icons/md';

import { blogPostsData } from '../../../data/blogPostsData';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionImage = motion(Image);
const MotionSimpleGrid = motion(SimpleGrid);

const RelatedPosts = ({ currentPostId, category, tags }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Number of cards to display based on screen size
  const cardsToShow = useBreakpointValue({ base: 1, md: 2, lg: 3 });
  
  // Find related posts based on category and tags
  useEffect(() => {
    if (blogPostsData && blogPostsData.length > 0) {
      // Filter out the current post
      const otherPosts = blogPostsData.filter(post => post.id !== currentPostId);
      
      // Find posts with the same category
      const sameCategoryPosts = otherPosts.filter(post => 
        post.category.toLowerCase() === category.toLowerCase()
      );
      
      // Find posts with at least one matching tag
      const sameTagPosts = otherPosts.filter(post => 
        post.tags.some(tag => tags.includes(tag))
      );
      
      // Combine and remove duplicates
      const combined = [...sameCategoryPosts, ...sameTagPosts];
      const uniquePosts = Array.from(new Set(combined.map(post => post.id)))
        .map(id => combined.find(post => post.id === id));
      
      // If we don't have enough related posts, add some recent posts
      if (uniquePosts.length < 3) {
        const recentPosts = otherPosts
          .filter(post => !uniquePosts.some(p => p.id === post.id))
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 3 - uniquePosts.length);
        
        setRelatedPosts([...uniquePosts, ...recentPosts].slice(0, 6));
      } else {
        setRelatedPosts(uniquePosts.slice(0, 6));
      }
    }
  }, [currentPostId, category, tags]);
  
  // Animate when in view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Handle navigation
  const handleNext = () => {
    if (currentIndex + cardsToShow < relatedPosts.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back to the beginning
    }
  };
  
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(relatedPosts.length - cardsToShow); // Loop to the end
    }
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
  const accentGradient = useColorModeValue(
    "linear(to-r, cyan.400, blue.500, purple.600)", 
    "linear(to-r, cyan.300, blue.400, purple.500)"
  );
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(45, 55, 72, 0.8)"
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
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.5,
        delay: i * 0.1
      }
    })
  };
  
  // Calculate estimated reading time
  const calculateReadingTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
  };

  // Related post card component
  const RelatedPostCard = ({ post, index }) => {
    const readingTime = calculateReadingTime(post.content || '');
    
    return (
      <MotionBox
        custom={index}
        variants={cardVariants}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Box
          as={RouterLink}
          to={`/blog/${post.id}`}
          bg={cardBg}
          backdropFilter="blur(10px)"
          borderRadius="lg"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="md"
          transition="all 0.3s"
          _hover={{ boxShadow: "lg" }}
          height="100%"
          display="flex"
          flexDirection="column"
        >
          {/* Image Container */}
          <Box position="relative" height="160px" overflow="hidden">
            <Image
              src={post.imageUrl}
              alt={post.title}
              objectFit="cover"
              width="100%"
              height="100%"
              transition="transform 0.3s ease"
              _groupHover={{ transform: 'scale(1.05)' }}
            />
            
            {/* Category Badge */}
            <Badge
              position="absolute"
              top={3}
              right={3}
              bg={useColorModeValue("rgba(255, 255, 255, 0.85)", "rgba(26, 32, 44, 0.85)")}
              color={useColorModeValue("blue.600", "blue.300")}
              fontSize="xs"
              fontWeight="medium"
              px={2}
              py={1}
              borderRadius="full"
              backdropFilter="blur(8px)"
              boxShadow="sm"
            >
              {post.category}
            </Badge>
          </Box>
          
          {/* Content */}
          <VStack 
            p={4} 
            align="start" 
            spacing={3}
            flex="1"
            justify="space-between"
          >
            <VStack align="start" spacing={2}>
              <Heading
                as="h3"
                fontSize="md"
                fontWeight="600"
                color={useColorModeValue("gray.800", "white")}
                noOfLines={2}
                lineHeight="tight"
              >
                {post.title}
              </Heading>
              
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.300")}
                noOfLines={2}
              >
                {post.excerpt}
              </Text>
            </VStack>
            
            <HStack 
              width="100%" 
              justify="space-between" 
              fontSize="xs"
              color={useColorModeValue("gray.600", "gray.400")}
              mt={2}
            >
              <HStack spacing={1}>
                <Icon as={MdDateRange} />
                <Text>{post.date}</Text>
              </HStack>
              
              <HStack spacing={1}>
                <Icon as={FaRegClock} />
                <Text>{readingTime} min read</Text>
              </HStack>
            </HStack>
          </VStack>
        </Box>
      </MotionBox>
    );
  };

  // If no related posts, don't render anything
  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <Box w="100%">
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
            top="-80px"
            right="-80px"
            width="200px"
            height="200px"
            borderRadius="full"
            bg="blue.400"
            opacity="0.1"
            filter="blur(60px)"
            zIndex="0"
          />
          
          <Box
            position="absolute"
            bottom="-50px"
            left="-50px"
            width="150px"
            height="150px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(50px)"
            zIndex="0"
          />
          
          {/* Header */}
          <MotionFlex
            p={6}
            justify="space-between"
            align="center"
            borderBottomWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <HStack spacing={3}>
              <Circle
                size="40px"
                bg={useColorModeValue("blue.50", "blue.900")}
                color={useColorModeValue("blue.500", "blue.300")}
              >
                <Icon as={MdOutlineArticle} boxSize={5} />
              </Circle>
              
              <VStack align="start" spacing={0}>
                <Text
                  fontSize="xs"
                  fontWeight="medium"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  color={useColorModeValue("gray.500", "gray.400")}
                >
                  Continue Reading
                </Text>
                
                <Heading
                  as="h2"
                  fontSize={{ base: "lg", md: "xl" }}
                  fontWeight="600"
                  color={useColorModeValue("gray.800", "white")}
                >
                  Related Articles
                </Heading>
              </VStack>
            </HStack>
            
            {/* Navigation Controls */}
            <HStack spacing={2}>
              <Tooltip label="Previous" placement="top">
                <Circle
                  as="button"
                  onClick={handlePrev}
                  size="36px"
                  bg={useColorModeValue("gray.100", "gray.700")}
                  color={useColorModeValue("gray.600", "gray.400")}
                  _hover={{
                    bg: useColorModeValue("gray.200", "gray.600"),
                    color: useColorModeValue("blue.600", "blue.300")
                  }}
                  transition="all 0.2s"
                >
                  <Icon as={FaChevronLeft} boxSize={4} />
                </Circle>
              </Tooltip>
              
              <Tooltip label="Next" placement="top">
                <Circle
                  as="button"
                  onClick={handleNext}
                  size="36px"
                  bg={useColorModeValue("gray.100", "gray.700")}
                  color={useColorModeValue("gray.600", "gray.400")}
                  _hover={{
                    bg: useColorModeValue("gray.200", "gray.600"),
                    color: useColorModeValue("blue.600", "blue.300")
                  }}
                  transition="all 0.2s"
                >
                  <Icon as={FaChevronRight} boxSize={4} />
                </Circle>
              </Tooltip>
            </HStack>
          </MotionFlex>
          
          {/* Cards Grid */}
          <Box p={6} position="relative" zIndex="1">
            <MotionSimpleGrid
              columns={{ base: 1, md: 2, lg: 3 }}
              spacing={6}
              variants={itemVariants}
            >
              {relatedPosts
                .slice(currentIndex, currentIndex + cardsToShow)
                .map((post, index) => (
                  <RelatedPostCard 
                    key={post.id} 
                    post={post} 
                    index={index} 
                  />
                ))}
            </MotionSimpleGrid>
          </Box>
          
          {/* Footer */}
          <MotionFlex
            p={6}
            justify="space-between"
            align="center"
            borderTopWidth="1px"
            borderColor={glassBorder}
            bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <HStack spacing={2}>
              <Icon 
                as={MdTrendingUp} 
                color={useColorModeValue("purple.500", "purple.300")} 
                boxSize={5} 
                />
                <Text
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.300")}
                >
                Trending Topics:
                </Text>
            </HStack>
            
            <HStack spacing={2} overflow="auto" maxW={{ base: "60%", md: "70%" }} py={1}>
                {['React', 'JavaScript', 'Web Development', 'Software Architecture', 'Entrepreneurship'].map((topic, index) => (
                <Tag
                    key={index}
                    size="sm"
                    borderRadius="full"
                    variant="subtle"
                    colorScheme={index % 2 === 0 ? "blue" : "purple"}
                    cursor="pointer"
                    _hover={{
                    transform: 'translateY(-2px)',
                    boxShadow: 'sm'
                    }}
                    transition="all 0.2s"
                    whiteSpace="nowrap"
                >
                    {topic}
                </Tag>
                ))}
            </HStack>
            
            <Button
                as={RouterLink}
                to="/blog"
                variant="ghost"
                size="sm"
                rightIcon={<MdArrowForward />}
                color={useColorModeValue("blue.600", "blue.300")}
                _hover={{
                bg: useColorModeValue("blue.50", "blue.900"),
                transform: 'translateX(2px)'
                }}
                display={{ base: "none", md: "flex" }}
            >
                View All Posts
            </Button>
            </MotionFlex>
        </MotionBox>
        
        {/* Mobile View All Button */}
        <MotionBox
          display={{ base: "block", md: "none" }}
          textAlign="center"
          mt={4}
          variants={itemVariants}
        >
          <Button
            as={RouterLink}
            to="/blog"
            size="md"
            rightIcon={<MdArrowForward />}
            bgGradient={accentGradient}
            color="white"
            _hover={{
                bgGradient: accentGradient,
                opacity: 0.9,
                transform: 'translateY(-2px)',
                boxShadow: 'md'
            }}
            borderRadius="full"
            px={6}
          >
            View All Posts
          </Button>
        </MotionBox>
      </MotionBox>
    </Box>
    );
};

export default RelatedPosts;
                
