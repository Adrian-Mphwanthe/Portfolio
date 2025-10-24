import { useState, useEffect, useRef } from 'react';
import {
  Box,
  Input,
  Text,
  VStack,
  HStack,
  Image,
  useColorModeValue,
  Button,
  Flex,
  Circle,
  Tag,
  Icon,
  SimpleGrid,
  Wrap,
  WrapItem,
  Heading,
  Badge,
  Container,
  Divider,
  useBreakpointValue,
  IconButton,
  Tooltip,
  InputGroup,
  InputRightElement,
  useToast,
  chakra
} from '@chakra-ui/react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { 
  MdArrowOutward, 
  MdChevronLeft, 
  MdChevronRight,
  MdOutlineEmail,
  MdSend,
  MdAccessTime,
  MdCategory,
  MdBookmark
} from 'react-icons/md';
import { 
  FaTwitter, 
  FaLinkedin, 
  FaCode, 
  FaLaptopCode, 
  FaBusinessTime, 
  FaNetworkWired,
  FaRegCalendarAlt
} from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

import { blogPostsData } from '../../../data/blogPostsData';

// Get first 3 blog posts for preview
const blogPosts = blogPostsData.slice(0, 3);

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionButton = motion(Button);
const MotionIconButton = motion(IconButton);
const MotionBadge = motion(Badge);
const MotionInput = motion(Input);

// Enhanced Newsletter Signup with glassmorphic design
const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Glassmorphic styles
  const glassBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(26, 32, 44, 0.8)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  // const accentGradient = useColorModeValue(
  //   "linear(to-r, blue.400, purple.500, pink.400)",
  //   "linear(to-r, blue.300, purple.400, pink.300)"
  // );

  // const accentGradient = useColorModeValue(
  //   "linear(to-r, blue.600, purple.700, red.600)",
  //   "linear(to-r, blue.400, purple.500, red.400)"
  // );

  const accentGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
  );
  
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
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
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email is required",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Subscription successful!",
        description: "You've been added to the newsletter.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      setEmail('');
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={glassBorder}
      overflow="hidden"
      boxShadow="lg"
      position="relative"
      p={8}
    >
      {/* Decorative elements */}
      <Box
        position="absolute"
        top="-50px"
        right="-50px"
        width="200px"
        height="200px"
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
      
      <VStack 
        spacing={6} 
        align="center" 
        position="relative"
        zIndex="1"
      >
        <MotionHeading 
          as="h2" 
          fontSize={{ base: "2xl", md: "3xl" }} 
          fontWeight="bold"
          textAlign="center"
          bgGradient={accentGradient}
          bgClip="text"
          variants={itemVariants}
        >
          Stay Updated with Latest Insights
        </MotionHeading>
        
        <MotionText 
          color={useColorModeValue('gray.700', 'gray.300')}
          fontSize="md" 
          fontWeight="400"
          lineHeight="tall"
          textAlign="center"
          maxW="xl"
          variants={itemVariants}
        >
          Subscribe to my newsletter for the latest articles on software development, 
          entrepreneurship, and technology trends. No spam, just valuable content delivered to your inbox.
        </MotionText>
        
        <MotionBox
          as="form"
          width="100%"
          maxW="md"
          onSubmit={handleSubmit}
          variants={itemVariants}
        >
          <Flex 
            direction={{ base: "column", md: "row" }} 
            gap={4}
          >
            <InputGroup size="lg">
              <MotionInput
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                bg={useColorModeValue("white", "gray.800")}
                borderWidth="1px"
                borderColor={glassBorder}
                boxShadow="sm"
                _focus={{
                  borderColor: "blue.400",
                  boxShadow: "0 0 0 1px blue.400"
                }}
                borderRadius="full"
                pl={6}
                pr={10}
                py={6}
                fontSize="md"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
              <InputRightElement h="full" pr={2}>
                <Icon as={MdOutlineEmail} color="gray.400" boxSize={5} />
              </InputRightElement>
            </InputGroup>
            
            <MotionButton
              type="submit"
              colorScheme="blue"
              size="lg"
              fontWeight="600"
              px={{ base: 8, md: 10 }}
              py={6}
              borderRadius="full"
              bgGradient={accentGradient}
              _hover={{
                bgGradient: accentGradient,
                opacity: 0.9,
                transform: 'translateY(-2px)',
                boxShadow: 'lg'
              }}
              _active={{
                transform: 'translateY(0)',
              }}
              isLoading={isSubmitting}
              loadingText="Subscribing"
              rightIcon={<MdSend />}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Subscribe
            </MotionButton>
          </Flex>
        </MotionBox>
        
        <MotionFlex 
          wrap="wrap" 
          justify="center" 
          gap={4} 
          mt={2}
          variants={itemVariants}
        >
          <HStack spacing={4}>
            <Tooltip label="Share on Twitter">
              <IconButton
                icon={<FaTwitter />}
                aria-label="Twitter"
                size="md"
                colorScheme="twitter"
                variant="ghost"
                borderRadius="full"
              />
            </Tooltip>
            <Tooltip label="Share on LinkedIn">
              <IconButton
                icon={<FaLinkedin />}
                aria-label="LinkedIn"
                size="md"
                colorScheme="linkedin"
                variant="ghost"
                borderRadius="full"
              />
            </Tooltip>
          </HStack>
        </MotionFlex>
      </VStack>
    </MotionBox>
  );
};

// Enhanced blog post card with glassmorphic design
const BlogPostCard = ({ post, isActive, index, totalPosts }) => {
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
    "rgba(255, 255, 255, 0.9)", 
    "rgba(45, 55, 72, 0.7)"
  );
  
  // Category icon mapping
  const categoryIcons = {
    'Dev': FaCode,
    'Tech': FaLaptopCode,
    'Business': FaBusinessTime,
    'Networking': FaNetworkWired
  };
  
  // Category color mapping
  const categoryColors = {
    'Dev': 'blue',
    'Tech': 'purple',
    'Business': 'green',
    'Networking': 'cyan'
  };
  
  return (
    <MotionFlex
      direction={{ base: "column", md: "row" }}
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={glassBorder}
      overflow="hidden"
      boxShadow="lg"
      height="100%"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
      position="relative"
      _hover={{
        boxShadow: "xl",
        transform: "translateY(-5px)"
      }}
      as={RouterLink}
      to={`/blog/${post.id}`}
    >
      {/* Post number indicator */}
      <Box
        position="absolute"
        top={4}
        left={4}
        zIndex="2"
      >
        <Badge
          bg={useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)")}
          backdropFilter="blur(10px)"
          color={useColorModeValue("gray.600", "gray.300")}
          fontSize="xs"
          fontWeight="bold"
          borderRadius="full"
          px={3}
          py={1}
          boxShadow="sm"
        >
          {index + 1}/{totalPosts}
        </Badge>
      </Box>
      
      {/* Image section */}
      <Box
        width={{ base: "100%", md: "50%" }}
        height={{ base: "200px", md: "auto" }}
        position="relative"
        overflow="hidden"
      >
        <Image
          src={post.imageUrl}
          alt={post.title}
          objectFit="cover"
          width="100%"
          height="100%"
          transition="transform 0.5s ease"
          _groupHover={{ transform: "scale(1.05)" }}
        />
        
        {/* Category indicator */}
        <Box
          position="absolute"
          bottom={4}
          left={4}
        >
          <Flex
            align="center"
            bg={useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)")}
            backdropFilter="blur(10px)"
            borderRadius="full"
            px={3}
            py={1}
            boxShadow="sm"
          >
            <Icon 
              as={categoryIcons[post.category] || FaCode} 
              mr={2} 
              color={useColorModeValue(`${categoryColors[post.category]}.500`, `${categoryColors[post.category]}.300`)} 
            />
            <Text fontSize="xs" fontWeight="bold">
              {post.category}
            </Text>
          </Flex>
        </Box>
        
        {/* Date badge */}
        <Box
          position="absolute"
          top={4}
          right={4}
        >
          <Flex
            align="center"
            bg={useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)")}
            backdropFilter="blur(10px)"
            borderRadius="full"
            px={3}
            py={1}
            boxShadow="sm"
          >
            <Icon as={FaRegCalendarAlt} mr={2} color="gray.500" />
            <Text fontSize="xs" fontWeight="medium" color={useColorModeValue("gray.600", "gray.400")}>
              {post.date}
            </Text>
          </Flex>
        </Box>
      </Box>
      
      {/* Content section */}
      <VStack
        width={{ base: "100%", md: "50%" }}
        p={6}
        spacing={4}
        align="flex-start"
        justify="center"
        bg={cardBg}
        backdropFilter="blur(10px)"
      >
        <Heading
          as="h3"
          fontSize="xl"
          fontWeight="bold"
          color={useColorModeValue("gray.800", "white")}
          noOfLines={2}
        >
          {post.title}
        </Heading>
        
        <Text 
          fontSize="md" 
          color={useColorModeValue("gray.600", "gray.300")}
          noOfLines={3}
          lineHeight="tall"
        >
          {post.excerpt}
        </Text>
        
        <Wrap spacing={2} mt={2}>
          {post.tags.map((tag, idx) => (
            <WrapItem key={idx}>
              <Tag 
                colorScheme={["blue", "purple", "green", "cyan", "orange"][idx % 5]} 
                size="sm" 
                fontSize="xs"
                borderRadius="md"
              >
                {tag}
              </Tag>
            </WrapItem>
          ))}
        </Wrap>
        
        <HStack 
          mt={2} 
          spacing={4} 
          width="100%" 
          justify="space-between"
          align="center"
        >
          <HStack spacing={2}>
            <Icon as={MdAccessTime} color="gray.500" />
            <Text fontSize="xs" color="gray.500">
              5 min read
            </Text>
          </HStack>
          
          <MotionBox
            display="inline-flex"
            alignItems="center"
            color={useColorModeValue("blue.500", "blue.300")}
            fontWeight="medium"
            fontSize="sm"
            whileHover={{ x: 5 }}
          >
            Read more
            <Icon as={MdArrowOutward} ml={1} />
          </MotionBox>
        </HStack>
      </VStack>
    </MotionFlex>
  );
};

// Main BlogPreview component
const BlogPreview = () => {
  const [currentPost, setCurrentPost] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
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
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
  );

  // const accentGradient = useColorModeValue(
  //   "linear(to-r, blue.600, purple.700, red.600)",
  //   "linear(to-r, blue.400, purple.500, red.400)"
  // );
  
  // Auto-advance blog posts
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentPost((prev) => (prev + 1) % blogPosts.length);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);
  
  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);
  
  // Navigation functions
  const goToPrevious = () => {
    setCurrentPost((prev) => (prev - 1 + blogPosts.length) % blogPosts.length);
  };
  
  const goToNext = () => {
    setCurrentPost((prev) => (prev + 1) % blogPosts.length);
  };
  
  // Animation when component comes into view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <Box w={"100%"} >
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="xl"
        position="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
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
        
        {/* Header section */}
        <Box 
          p={8}
          position="relative"
          zIndex="1"
        >
          <MotionBox
            variants={itemVariants}
          >
            <VStack spacing={2} align="center" mb={6}>
              {/* <Badge 
                colorScheme="blue" 
                px={3} 
                py={1} 
                borderRadius="full" 
                textTransform="uppercase"
                letterSpacing="wider"
                fontWeight="bold"
                fontSize="xs"
              >
                Insights & Tutorials
              </Badge> */}
              
              <Text 
                textAlign="center" 
                lineHeight="1.25rem"
                color={useColorModeValue('gray.500', 'gray.300')} 
                fontWeight="600"
                fontSize="xs"
                textTransform="uppercase"
                letterSpacing="wider"
                as={MotionText}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                Insights & Tutorials
              </Text>
              <MotionHeading
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                textAlign="center"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Latest From The Blog
              </MotionHeading>
              
              <Text
                fontSize="md"
                textAlign="center"
                color={useColorModeValue("gray.600", "gray.400")}
                maxW="2xl"
                mt={2}
              >
                Thoughts, tutorials, and insights on software development, entrepreneurship, and technology trends.
              </Text>
            </VStack>
          </MotionBox>
          
          {/* Blog posts carousel */}
          <MotionBox
            position="relative"
            px={{ base: 2, md: 8 }}
            py={4}
            variants={itemVariants}
          >
            <Flex justify="center" align="center" position="relative">
              {/* Previous button */}
              <MotionIconButton
                icon={<MdChevronLeft size={24} />}
                aria-label="Previous post"
                position="absolute"
                left={0}
                zIndex={2}
                bg={useColorModeValue("white", "gray.800")}
                color={useColorModeValue("gray.800", "white")}
                rounded="full"
                boxShadow="md"
                onClick={goToPrevious}
                opacity={0.8}
                _hover={{ opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              />
              
              {/* Blog posts */}
              <Box width="100%" px={{ base: 6, md: 12 }}>
                <AnimatePresence mode="wait">
                  <BlogPostCard 
                    key={currentPost}
                    post={blogPosts[currentPost]}
                    isActive={true}
                    index={currentPost}
                    totalPosts={blogPosts.length}
                  />
                </AnimatePresence>
              </Box>
              
              {/* Next button */}
              <MotionIconButton
                icon={<MdChevronRight size={24} />}
                aria-label="Next post"
                position="absolute"
                right={0}
                zIndex={2}
                bg={useColorModeValue("white", "gray.800")}
                color={useColorModeValue("gray.800", "white")}
                rounded="full"
                boxShadow="md"
                onClick={goToNext}
                opacity={0.8}
                _hover={{ opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              />
            </Flex>
            
            {/* Pagination dots */}
            <HStack 
              spacing={2} 
              justify="center" 
              mt={6}
            >
              {blogPosts.map((_, index) => (
                <MotionBox
                  key={index}
                  as="button"
                  width={index === currentPost ? "10px" : "8px"}
                  height={index === currentPost ? "10px" : "8px"}
                  borderRadius="full"
                  bg={index === currentPost 
                    ? useColorModeValue("blue.500", "blue.400") 
                    : useColorModeValue("gray.300", "gray.600")}
                  onClick={() => setCurrentPost(index)}
                  transition="all 0.2s"
                  _hover={{ transform: 'scale(1.2)' }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </HStack>
          </MotionBox>
        </Box>
        
        {/* Footer section */}
        <MotionBox
          p={6}
          borderTopWidth="1px"
          borderColor={glassBorder}
          bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
          position="relative"
          zIndex="1"
          variants={itemVariants}
        >
          <Flex 
            justify="space-between" 
            align="center"
            direction={{ base: "column", sm: "row" }}
            gap={4}
          >
            <Text
              fontSize="sm"
              color={useColorModeValue("gray.600", "gray.400")}
              textAlign={{ base: "center", sm: "left" }}
            >
              Showing {blogPosts.length} of {blogPostsData.length} articles
            </Text>
            
            <MotionButton
              as={RouterLink}
              to="/blog"
              rightIcon={<MdArrowOutward />}
              colorScheme="blue"
              variant="outline"
              size="sm"
              borderRadius="full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Posts
            </MotionButton>
          </Flex>
        </MotionBox>
      </MotionBox>
      
      {/* Newsletter Section */}
      <Box mt={2}>
        <NewsletterSignup />
      </Box>
    </Box>
  );
};

export default BlogPreview;
