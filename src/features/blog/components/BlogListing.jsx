import { useState, useEffect } from 'react';
import { 
  Box, 
  VStack,
  HStack,
  Text,
  useColorModeValue,
  SimpleGrid,
  Container,
  Flex,
  Icon,
  Badge,
  Heading,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Divider,
  InputGroup,
  Input,
  InputRightElement,
  Select,
  Skeleton,
  Circle,
  Wrap,
  WrapItem,
  useDisclosure
} from '@chakra-ui/react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaSearch, 
  FaSortAmountDown, 
  FaSortAmountUp, 
  FaFilter, 
  FaRss, 
  FaBookmark 
} from 'react-icons/fa';
import { 
  MdFilterList, 
  MdViewList, 
  MdGridView, 
  MdOutlineArticle,
  MdTune,
  MdSort
} from 'react-icons/md';

import { TbChevronDown } from 'react-icons/tb'

import BlogCard from './BlogCard';
import BlogCategories from './BlogCategories';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionSimpleGrid = motion(SimpleGrid);
const MotionBadge = motion(Badge);

const BlogListing = ({ allBlogPosts }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [sortOrder, setSortOrder] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  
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
  
  const categories = ['All', 'Dev', 'Tech', 'Business', 'AI', 'Networking'];
  
  const posts = allBlogPosts;
  
  // Filter posts by category and search query
  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });
  
  // Sort posts
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    
    if (sortOrder === 'newest') {
      return dateB - dateA;
    } else if (sortOrder === 'oldest') {
      return dateA - dateB;
    }
    
    return 0;
  });
  
  // Handle search
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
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
        delay: i * 0.1,
        duration: 0.4,
        ease: "easeOut"
      }
    }),
    exit: { 
      opacity: 0, 
      y: 20,
      transition: { duration: 0.3 }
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
        {/* Categories Section */}
        <MotionBox variants={itemVariants} mb={2}>
          <BlogCategories
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </MotionBox>
        
        {/* Main Content Section */}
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
          
          {/* Header with filters and controls */}
          <MotionFlex
            p={6}
            borderBottomWidth="1px"
            borderColor={glassBorder}
            justify="space-between"
            align="center"
            wrap="wrap"
            gap={4}
            position="relative"
            zIndex="1"
            bg={useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(26, 32, 44, 0.5)")}
            variants={itemVariants}
          >
            <HStack spacing={4}>
              <Circle
                size="40px"
                bg={useColorModeValue("blue.50", "blue.900")}
                color={useColorModeValue("blue.500", "blue.300")}
              >
                <Icon as={MdOutlineArticle} boxSize={5} />
              </Circle>
              
              <VStack spacing={0} align="start">
                <HStack>
                  <MotionHeading
                    as="h2"
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight="700"
                    color={useColorModeValue("gray.800", "white")}
                  >
                    {activeCategory} { activeCategory === "All"? "Categories" : "Category" }
                  </MotionHeading>
                  
                  <MotionBadge
                    colorScheme="blue"
                    variant="subtle"
                    borderRadius="full"
                    px={2}
                    py={1}
                    fontSize="xs"
                    fontWeight="medium"
                  >
                    {filteredPosts.length} {filteredPosts.length > 1 ? 'Posts' : 'Post'}
                  </MotionBadge>
                </HStack>
                
                <Text
                  fontSize="sm"
                  color={useColorModeValue("gray.600", "gray.400")}
                >
                  {activeCategory === "All" 
                    ? "Browse all articles across different topics" 
                    : `Articles related to ${activeCategory}`}
                </Text>
              </VStack>
            </HStack>
            
            {/* Search and Filter Controls */}
            <HStack spacing={4}>
              <InputGroup size="sm" width={{ base: "full", md: "200px" }}>
                <Input
                  placeholder="Search articles..."
                  borderRadius="full"
                  bg={useColorModeValue("white", "gray.800")}
                  borderColor={useColorModeValue("gray.200", "gray.600")}
                  _focus={{
                    borderColor: useColorModeValue("blue.400", "blue.300"),
                    boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                  }}
                  value={searchQuery}
                  onChange={handleSearch}
                  onFocus={() => setIsSearching(true)}
                  onBlur={() => setIsSearching(false)}
                />
                <InputRightElement>
                  <Icon 
                    as={FaSearch} 
                    color={isSearching ? "blue.400" : "gray.400"} 
                    boxSize={3}
                  />
                </InputRightElement>
              </InputGroup>
              
              <Menu closeOnSelect={true}>
                <MenuButton
                  as={Button}
                  size="sm"
                  rightIcon={<TbChevronDown />}
                  leftIcon={<MdSort />}
                  variant="outline"
                  borderRadius="full"
                  borderColor={useColorModeValue("gray.200", "gray.600")}
                  bg={useColorModeValue("white", "gray.800")}
                >
                  {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
                </MenuButton>
                <MenuList
                  bg={useColorModeValue("white", "gray.800")}
                  borderColor={useColorModeValue("gray.200", "gray.700")}
                  boxShadow="lg"
                  borderRadius="md"
                  zIndex="dropdown"
                >
                  <MenuItem 
                    icon={<FaSortAmountDown />} 
                    onClick={() => setSortOrder('newest')}
                    bg={sortOrder === 'newest' ? useColorModeValue("blue.50", "blue.900") : "transparent"}
                    color={sortOrder === 'newest' ? useColorModeValue("blue.600", "blue.300") : "inherit"}
                  >
                    Newest First
                  </MenuItem>
                  <MenuItem 
                    icon={<FaSortAmountUp />} 
                    onClick={() => setSortOrder('oldest')}
                    bg={sortOrder === 'oldest' ? useColorModeValue("blue.50", "blue.900") : "transparent"}
                    color={sortOrder === 'oldest' ? useColorModeValue("blue.600", "blue.300") : "inherit"}
                  >
                    Oldest First
                  </MenuItem>
                </MenuList>
              </Menu>
              
              <HStack 
                spacing={1} 
                bg={useColorModeValue("gray.100", "gray.700")} 
                borderRadius="full" 
                p={1}
                display={{ base: "none", md: "flex" }}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  borderRadius="full"
                  aria-label="Grid view"
                  bg={viewMode === 'grid' ? useColorModeValue("white", "gray.800") : "transparent"}
                  boxShadow={viewMode === 'grid' ? "sm" : "none"}
                  onClick={() => setViewMode('grid')}
                  p={2}
                >
                  <Icon as={MdGridView} boxSize={5} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  borderRadius="full"
                  aria-label="List view"
                  bg={viewMode === 'list' ? useColorModeValue("white", "gray.800") : "transparent"}
                  boxShadow={viewMode === 'list' ? "sm" : "none"}
                  onClick={() => setViewMode('list')}
                  p={2}
                >
                  <Icon as={MdViewList} boxSize={5} />
                </Button>
              </HStack>
            </HStack>
          </MotionFlex>
          
          {/* Blog Posts Grid */}
          <Box p={6} position="relative" zIndex="1">
            {filteredPosts.length === 0 ? (
              <MotionBox
                textAlign="center"
                py={10}
                variants={itemVariants}
              >
                <Icon 
                  as={MdFilterList} 
                  boxSize={12} 
                  color={useColorModeValue("gray.300", "gray.600")} 
                  mb={4}
                />
                <Heading
                  as="h3"
                  fontSize="xl"
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  mb={2}
                >
                  No posts found
                </Heading>
                <Text color={useColorModeValue("gray.500", "gray.500")}>
                  Try changing your search or filter criteria
                </Text>
                <Button
                  mt={6}
                  colorScheme="blue"
                  size="sm"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </Button>
              </MotionBox>
            ) : (
              <AnimatePresence mode="wait">
                <MotionSimpleGrid
                  key={`${viewMode}-${activeCategory}-${sortOrder}`}
                  columns={{ base: 1, md: viewMode === 'grid' ? 2 : 1 }}
                  spacing={6}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={containerVariants}
                >
                  {sortedPosts.map((post, index) => (
                    <MotionBox
                      key={post.id}
                      custom={index}
                      variants={cardVariants}
                    >
                      <BlogCard post={post} />
                    </MotionBox>
                  ))}
                </MotionSimpleGrid>
              </AnimatePresence>
            )}
          </Box>
          
          {/* Footer with pagination or load more */}
          {filteredPosts.length > 0 && (
            <MotionFlex
              p={6}
              borderTopWidth="1px"
              borderColor={glassBorder}
              justify="space-between"
              align="center"
              bg={useColorModeValue("rgba(255, 255, 255, 0.3)", "rgba(26, 32, 44, 0.3)")}
              variants={itemVariants}
            >
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.400")}
              >
                Showing {filteredPosts.length} of {posts.length} posts
              </Text>
              
              <Button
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
                leftIcon={<Icon as={FaRss} />}
              >
                Subscribe to Updates
              </Button>
            </MotionFlex>
          )}
        </MotionBox>
        
        {/* Saved Articles Section - Optional */}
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
        >
          <Flex 
            justify="space-between" 
            align="center" 
            mb={4}
          >
            <HStack spacing={3}>
              <Circle
                size="36px"
                bg={useColorModeValue("purple.50", "purple.900")}
                color={useColorModeValue("purple.500", "purple.300")}
              >
                <Icon as={FaBookmark} boxSize={4} />
              </Circle>
              
              <Heading
                as="h3"
                fontSize="lg"
                fontWeight="600"
                color={useColorModeValue("gray.800", "white")}
              >
                Reading List
              </Heading>
            </HStack>
            
            <Button
              variant="ghost"
              size="sm"
              colorScheme="purple"
              borderRadius="full"
              fontWeight="medium"
            >
              View All
            </Button>
          </Flex>
          
          <Text
            fontSize="sm"
            color={useColorModeValue("gray.600", "gray.400")}
            mb={4}
          >
            Bookmark articles to read later by clicking the bookmark icon on any post.
          </Text>
          
          <Wrap spacing={3}>
            {['Software Architecture', 'React Development', 'Entrepreneurship'].map((topic, index) => (
              <WrapItem key={index}>
                <Badge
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
                >
                  {topic}
                </Badge>
              </WrapItem>
            ))}
          </Wrap>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default BlogListing;
                  