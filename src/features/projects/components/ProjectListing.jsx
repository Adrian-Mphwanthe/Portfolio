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
  Divider,
  Button,
  Tooltip,
  Circle,
  Skeleton,
  SkeletonText
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MdOutlineCategory, 
  MdOutlineApps, 
  MdOutlineBusinessCenter,
  MdFilterAlt,
  MdGridView,
  MdViewList,
  MdOutlineSort
} from 'react-icons/md';

import ProjectCard from './ProjectCard';
import ProjectCategories from './ProjectCategories';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionSimpleGrid = motion(SimpleGrid);

// Category icon mapping
const categoryIcons = {
  'All': MdOutlineCategory,
  'Apps': MdOutlineApps,
  'Business': MdOutlineBusinessCenter
};

const ProjectListing = ({ allProjects }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  
  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Animate when in view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const categories = ['All', 'Apps', 'Business'];
  const projects = allProjects;

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);
  
  // Get the appropriate icon for the active category
  const ActiveCategoryIcon = categoryIcons[activeCategory] || MdOutlineCategory;
  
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
  
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };
  
  // Skeleton loader for projects
  const ProjectSkeleton = () => (
    <Box
      borderRadius="xl"
      overflow="hidden"
      boxShadow="md"
      height="full"
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderWidth="1px"
      borderColor={glassBorder}
    >
      <Skeleton height="220px" />
      <Box p={5}>
        <SkeletonText mt={2} noOfLines={3} spacing={4} />
        <Skeleton height="20px" mt={4} />
      </Box>
    </Box>
  );

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Categories filter */}
        <ProjectCategories
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        {/* Main content container */}
        <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="lg"
          position="relative"
          // mb={8}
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
            filter="blur(50px)"
            zIndex="0"
          />
          
          <Box
            position="absolute"
            bottom="-60px"
            left="-60px"
            width="150px"
            height="150px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(40px)"
            zIndex="0"
          />
          
          {/* Header section */}
          <MotionFlex
            direction={{ base: "column", md: "row" }}
            align={{ base: "start", md: "center" }}
            justify="space-between"
            p={{ base: 6, md: 8 }}
            bg={cardBg}
            borderBottom="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <HStack spacing={4} mb={{ base: 4, md: 0 }}>
              <Circle
                size="40px"
                bg={useColorModeValue(`${activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}.50`, 
                                      `${activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}.900`)}
                color={useColorModeValue(`${activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}.500`, 
                                        `${activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}.300`)}
                borderWidth="1px"
                borderColor={useColorModeValue(`${activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}.100`, 
                                              `${activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}.700`)}
                boxShadow="sm"
              >
                <Icon as={ActiveCategoryIcon} boxSize={5} />
              </Circle>
              
              <Box>
                <MotionHeading 
                  as="h2" 
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="600"
                  color={useColorModeValue('gray.700', 'white')}
                  variants={itemVariants}
                >
                  {activeCategory} {activeCategory === "All" ? "Categories" : "Category"}
                </MotionHeading>
                
                <HStack spacing={2}>
                  <MotionBadge
                    colorScheme={activeCategory === 'All' ? 'blue' : activeCategory === 'Apps' ? 'purple' : 'green'}
                    variant="subtle"
                    borderRadius="full"
                    px={2}
                    variants={itemVariants}
                  >
                    {filteredProjects.length} {filteredProjects.length > 1 ? 'Projects' : 'Project'}
                  </MotionBadge>
                  
                  {activeCategory !== 'All' && (
                    <MotionText
                      fontSize="sm"
                      color={useColorModeValue('gray.500', 'gray.400')}
                      variants={itemVariants}
                    >
                      Specialized work in {activeCategory.toLowerCase()} development
                    </MotionText>
                  )}
                </HStack>
              </Box>
            </HStack>
            
            {/* View controls */}
            <HStack spacing={4}>
              <Tooltip label="Sort projects" placement="top">
                <Button
                  leftIcon={<MdOutlineSort />}
                  variant="ghost"
                  size="sm"
                  color={useColorModeValue('gray.600', 'gray.300')}
                  _hover={{
                    bg: useColorModeValue('gray.100', 'gray.700')
                  }}
                >
                  Sort
                </Button>
              </Tooltip>
              
              <Divider orientation="vertical" height="20px" />
              
              <HStack spacing={1} bg={useColorModeValue('gray.100', 'gray.700')} borderRadius="md" p={1}>
                <Tooltip label="Grid view" placement="top">
                  <Button
                    size="sm"
                    variant={viewMode === 'grid' ? 'solid' : 'ghost'}
                    bg={viewMode === 'grid' ? useColorModeValue('white', 'gray.600') : 'transparent'}
                    boxShadow={viewMode === 'grid' ? 'sm' : 'none'}
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    p={2}
                    minW="auto"
                    h="auto"
                  >
                    <Icon as={MdGridView} boxSize={5} />
                  </Button>
                </Tooltip>
                
                <Tooltip label="List view" placement="top">
                  <Button
                    size="sm"
                    variant={viewMode === 'list' ? 'solid' : 'ghost'}
                    bg={viewMode === 'list' ? useColorModeValue('white', 'gray.600') : 'transparent'}
                    boxShadow={viewMode === 'list' ? 'sm' : 'none'}
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    p={2}
                    minW="auto"
                    h="auto"
                  >
                    <Icon as={MdViewList} boxSize={5} />
                  </Button>
                </Tooltip>
              </HStack>
            </HStack>
          </MotionFlex>
          
          {/* Projects grid */}
          <Box p={{ base: 6, md: 8 }} position="relative" zIndex="1">
            {isLoading ? (
              <SimpleGrid
                columns={{ base: 1, md: viewMode === 'grid' ? 2 : 1 }}
                spacing={6}
                w="100%"
              >
                {[...Array(4)].map((_, index) => (
                  <ProjectSkeleton key={index} />
                ))}
              </SimpleGrid>
            ) : (
              <MotionSimpleGrid
                columns={{ base: 1, md: viewMode === 'grid' ? 2 : 1 }}
                spacing={6}
                w="100%"
                variants={gridVariants}
              >
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project, index) => (
                    <MotionBox
                      key={project.id}
                      variants={itemVariants}
                      custom={index}
                    >
                      <ProjectCard 
                        project={project} 
                        viewMode={viewMode}
                      />
                    </MotionBox>
                  ))
                ) : (
                  <MotionBox
                    textAlign="center"
                    py={10}
                    variants={itemVariants}
                  >
                    <Icon 
                      as={MdFilterAlt} 
                      boxSize={12} 
                      color={useColorModeValue('gray.300', 'gray.600')} 
                      mb={4}
                    />
                    <Heading size="md" mb={2}>No Projects Found</Heading>
                    <Text color={useColorModeValue('gray.500', 'gray.400')}>
                      There are no projects in the {activeCategory} category yet.
                    </Text>
                    <Button
                      mt={4}
                      colorScheme="blue"
                      variant="outline"
                      onClick={() => setActiveCategory('All')}
                    >
                      View All Projects
                    </Button>
                  </MotionBox>
                )}
              </MotionSimpleGrid>
            )}
          </Box>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ProjectListing;