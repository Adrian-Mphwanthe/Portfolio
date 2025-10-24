import { useState, useEffect, useRef } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Image, 
  Flex, 
  Icon, 
  Badge, 
  HStack,
  VStack,
  useColorModeValue,
  Container,
  Button,
  Circle,
  LinkBox,
  LinkOverlay,
  Tooltip,
  chakra,
  IconButton,
  Divider
} from '@chakra-ui/react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaArrowRight, 
  FaExternalLinkAlt, 
  FaCode, 
  FaRegLightbulb,
  FaChevronLeft,
  FaChevronRight,
  FaGithub
} from 'react-icons/fa';
import { 
  MdOutlineCategory, 
  MdArrowForward, 
  MdOutlineVerified,
  MdOutlineRecommend,
  MdDateRange,
  MdTag
} from 'react-icons/md';

import { projectsData } from '../../../data/projectsData';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionImage = motion(Image);
const MotionCircle = motion(Circle);

const RelatedProjects = ({ currentProjectId, maxProjects = 6 }) => {
  // Filter out current project and get related projects
  const relatedProjects = projectsData
    .filter(project => project.id !== currentProjectId)
    .slice(0, maxProjects);
  
  // Carousel state
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);
  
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
  
  // Carousel navigation
  const nextSlide = () => {
    setCurrentIndex(prev => 
      prev + 1 >= relatedProjects.length ? 0 : prev + 1
    );
  };
  
  const prevSlide = () => {
    setCurrentIndex(prev => 
      prev === 0 ? relatedProjects.length - 1 : prev - 1
    );
  };
  
  // Auto-advance carousel (optional)
  useEffect(() => {
    const timer = setTimeout(() => {
      // Uncomment to enable auto-advance
      // nextSlide();
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);
  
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
  
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    })
  };

  // Custom styled heading with decorative elements
  const StyledHeading = chakra(MotionHeading, {
    baseStyle: {
      position: "relative",
      _after: {
        content: '""',
        position: "absolute",
        bottom: "-10px",
        left: "0",
        width: "60px",
        height: "4px",
        borderRadius: "full"
      }
    }
  });

  // Carousel indicator dots
  const renderDots = () => {
    return (
      <HStack justify="center" spacing={2} mt={6}>
        {relatedProjects.map((_, idx) => (
          <Circle
            key={idx}
            size="8px"
            bg={idx === currentIndex ? 
              useColorModeValue("blue.500", "blue.400") : 
              useColorModeValue("gray.300", "gray.600")
            }
            cursor="pointer"
            onClick={() => setCurrentIndex(idx)}
            transition="all 0.2s"
            _hover={{ transform: 'scale(1.2)' }}
          />
        ))}
      </HStack>
    );
  };

  // Direction state for animations
  const [direction, setDirection] = useState(0);
  
  // Update direction when changing slides
  const handleNext = () => {
    setDirection(1);
    nextSlide();
  };
  
  const handlePrev = () => {
    setDirection(-1);
    prevSlide();
  };

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Main Glassmorphic Card Container */}
        <MotionBox
          variants={itemVariants}
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          boxShadow="lg"
          overflow="hidden"
          position="relative"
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
          
          {/* Card Header */}
          <Box
            p={6}
            position="relative"
            zIndex="1"
            bg={useColorModeValue("rgba(255, 255, 255, 0.9)", "rgba(26, 32, 44, 0.9)")}
            borderBottomWidth="1px"
            borderColor={glassBorder}
          >
            <HStack spacing={3} mb={2}>
              <MotionCircle
                size="40px"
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
                boxShadow="md"
                borderWidth="1px"
                borderColor={useColorModeValue("purple.100", "purple.700")}
              >
                <Icon as={MdOutlineRecommend} boxSize={5} />
              </MotionCircle>
              <MotionBadge
                colorScheme="purple"
                variant="subtle"
                fontSize="sm"
                px={3}
                py={1}
                borderRadius="full"
                initial={{ opacity: 0, x: -10 }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  transition: { delay: 0.2, duration: 0.3 }
                }}
              >
                Explore More
              </MotionBadge>
            </HStack>
            
            <Flex justify="space-between" align="flex-end">
              <Box>
                <StyledHeading
                  as="h2"
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="700"
                  color={useColorModeValue("gray.800", "white")}
                  _after={{
                    bgGradient: accentGradient
                  }}
                  mb={4}
                >
                  Related Projects
                </StyledHeading>
                
                <MotionText
                  fontSize={{ base: "md", md: "lg" }}
                  color={useColorModeValue("gray.600", "gray.300")}
                  maxW="2xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.3, duration: 0.4 }
                  }}
                >
                  Discover more innovative solutions and technical projects in my portfolio.
                </MotionText>
              </Box>
              
              {/* Slide Counter */}
              <Badge
                px={3}
                py={1}
                borderRadius="full"
                bg={useColorModeValue("blue.50", "blue.900")}
                color={useColorModeValue("blue.600", "blue.200")}
                fontSize="sm"
                fontWeight="medium"
                boxShadow="sm"
              >
                {currentIndex + 1} / {relatedProjects.length}
              </Badge>
            </Flex>
          </Box>
          
          {/* Card Content - Carousel */}
          <Box
            position="relative"
            height={{ base: "550px", md: "500px" }}
            overflow="hidden"
          >
            {/* Navigation Buttons - Overlaid on content */}
            <Flex 
              position="absolute" 
              inset="0" 
              align="center" 
              justify="space-between" 
              px={4}
              zIndex={2}
              pointerEvents="none"
            >
              <IconButton
                icon={<FaChevronLeft />}
                aria-label="Previous project"
                variant="solid"
                colorScheme="blue"
                size="md"
                isRound
                onClick={handlePrev}
                opacity={0.8}
                _hover={{
                  transform: 'translateX(-2px)',
                  opacity: 1
                }}
                pointerEvents="auto"
              />
              <IconButton
                icon={<FaChevronRight />}
                aria-label="Next project"
                variant="solid"
                colorScheme="blue"
                size="md"
                isRound
                onClick={handleNext}
                opacity={0.8}
                _hover={{
                  transform: 'translateX(2px)',
                  opacity: 1
                }}
                pointerEvents="auto"
              />
            </Flex>
            
            {/* Animated Slides */}
            <AnimatePresence initial={false} custom={direction}>
              <MotionBox
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                position="absolute"
                width="100%"
                height="100%"
                p={6}
              >
                <Flex 
                  direction={{ base: "column", md: "row" }}
                  height="100%"
                  bg={cardBg}
                  backdropFilter="blur(8px)"
                  borderRadius="lg"
                  overflow="hidden"
                  boxShadow="md"
                >
                  {/* Project Image Section */}
                  <Box
                    width={{ base: "100%", md: "50%" }}
                    height={{ base: "200px", md: "auto" }}
                    position="relative"
                    overflow="hidden"
                  >
                    <Image
                      src={relatedProjects[currentIndex].imageUrl}
                      alt={relatedProjects[currentIndex].title}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s ease"
                      _hover={{ transform: 'scale(1.05)' }}
                    />
                    
                    {/* Overlay with badges */}
                    <Box
                      position="absolute"
                      top={0}
                      left={0}
                      right={0}
                      p={4}
                      zIndex={1}
                    >
                      <HStack spacing={2}>
                        <Badge
                          bg={useColorModeValue("rgba(255, 255, 255, 0.85)", "rgba(26, 32, 44, 0.85)")}
                          color={useColorModeValue("purple.600", "purple.300")}
                          fontSize="xs"
                          fontWeight="medium"
                          px={2}
                          py={1}
                          borderRadius="full"
                          backdropFilter="blur(4px)"
                          boxShadow="sm"
                          display="flex"
                          alignItems="center"
                        >
                          <Icon as={MdOutlineCategory} mr={1} />
                          {relatedProjects[currentIndex].category}
                        </Badge>
                        
                        <Badge
                            bg={useColorModeValue("rgba(255, 255, 255, 0.85)", "rgba(26, 32, 44, 0.85)")}
                            color={useColorModeValue("green.600", "green.300")}
                            fontSize="xs"
                            fontWeight="medium"
                            px={2}
                            py={1}
                            borderRadius="full"
                            backdropFilter="blur(4px)"
                            boxShadow="sm"
                            display="flex"
                            alignItems="center"
                            >
                            <Icon as={MdOutlineVerified} mr={1} />
                            {relatedProjects[currentIndex].status}
                            </Badge>
                        </HStack>
                        </Box>
                    </Box>
                    
                    {/* Project Details Section */}
                    <VStack
                        width={{ base: "100%", md: "50%" }}
                        p={{ base: 4, md: 6 }}
                        spacing={4}
                        align="start"
                        justify="space-between"
                        height="100%"
                    >
                        {/* Upper Content */}
                        <Box>
                        <Heading
                            as="h3"
                            fontSize={{ base: "xl", md: "2xl" }}
                            fontWeight="700"
                            color={useColorModeValue("gray.800", "white")}
                            mb={2}
                            bgGradient={accentGradient}
                            bgClip="text"
                        >
                            <LinkOverlay as={RouterLink} to={`/projects/${relatedProjects[currentIndex].id}`}>
                            {relatedProjects[currentIndex].title}
                            </LinkOverlay>
                        </Heading>
                        
                        <HStack spacing={4} mb={4}>
                            <HStack>
                            <Icon 
                                as={MdDateRange} 
                                color={useColorModeValue("gray.500", "gray.400")} 
                            />
                            <Text 
                                fontSize="sm" 
                                color={useColorModeValue("gray.600", "gray.400")}
                            >
                                {relatedProjects[currentIndex].status}
                            </Text>
                            </HStack>
                            
                            <HStack>
                            <Icon 
                                as={MdTag} 
                                color={useColorModeValue("gray.500", "gray.400")} 
                            />
                            <Text 
                                fontSize="sm" 
                                color={useColorModeValue("gray.600", "gray.400")}
                            >
                                {relatedProjects[currentIndex].category}
                            </Text>
                            </HStack>
                        </HStack>
                        
                        <Text
                            fontSize="md"
                            color={useColorModeValue("gray.700", "gray.300")}
                            lineHeight="tall"
                            mb={4}
                        >
                            {relatedProjects[currentIndex].description}
                        </Text>
                        
                        {/* Tags */}
                        <Flex wrap="wrap" gap={2} mb={4}>
                            {relatedProjects[currentIndex].tags.map((tag, idx) => (
                            <Badge
                                key={idx}
                                colorScheme="blue"
                                variant="subtle"
                                fontSize="xs"
                                borderRadius="full"
                                px={2}
                                py={1}
                            >
                                {tag}
                            </Badge>
                            ))}
                        </Flex>
                        
                        <Divider 
                            my={4} 
                            borderColor={useColorModeValue("gray.200", "gray.700")} 
                        />
                        
                        {/* Key Features/Highlights */}
                        <VStack align="start" spacing={2}>
                            <Text
                            fontSize="sm"
                            fontWeight="600"
                            color={useColorModeValue("gray.700", "gray.300")}
                            textTransform="uppercase"
                            letterSpacing="wide"
                            >
                            Key Highlights
                            </Text>
                            
                            <HStack spacing={4} flexWrap="wrap">
                            <HStack>
                                <Circle
                                size="24px"
                                bg={useColorModeValue("blue.50", "blue.900")}
                                color={useColorModeValue("blue.500", "blue.300")}
                                >
                                <Icon as={FaCode} boxSize={3} />
                                </Circle>
                                <Text fontSize="sm">Technical Excellence</Text>
                            </HStack>
                            
                            <HStack>
                                <Circle
                                size="24px"
                                bg={useColorModeValue("green.50", "green.900")}
                                color={useColorModeValue("green.500", "green.300")}
                                >
                                <Icon as={FaRegLightbulb} boxSize={3} />
                                </Circle>
                                <Text fontSize="sm">Innovation</Text>
                            </HStack>
                            </HStack>
                        </VStack>
                        </Box>
                        
                        {/* Action Buttons */}
                        <HStack spacing={4} width="100%">
                        <Button
                            as={RouterLink}
                            to={`/projects/${relatedProjects[currentIndex].id}`}
                            size="md"
                            colorScheme={"blue"}
                            rightIcon={<FaArrowRight />}
                            bgGradient={accentGradient}
                            _hover={{
                            bgGradient: accentGradient,
                            opacity: 0.9,
                            transform: 'translateY(-2px)',
                            boxShadow: 'md'
                            }}
                            flex="1"
                        >
                            View Details
                        </Button>
                        
                        <Tooltip label="View on GitHub" placement="top">
                            <IconButton
                            aria-label="GitHub repository"
                            icon={<FaGithub />}
                            variant="outline"
                            colorScheme="gray"
                            />
                        </Tooltip>
                        
                        <Tooltip label="Live demo" placement="top">
                            <IconButton
                            aria-label="Live demo"
                            icon={<FaExternalLinkAlt />}
                            variant="outline"
                            colorScheme="blue"
                            />
                        </Tooltip>
                        </HStack>
                    </VStack>
                    </Flex>
                </MotionBox>
                </AnimatePresence>
            </Box>
            {/* Carousel Dots */}
            <Box mx={"auto"} py={4}>
              {renderDots()}
            </Box>
            
            {/* Card Footer */}
            <Box
                p={6}
                position="relative"
                zIndex="1"
                bg={useColorModeValue("rgba(255, 255, 255, 0.9)", "rgba(26, 32, 44, 0.9)")}
                borderTopWidth="1px"
                borderColor={glassBorder}
            >
                <Flex 
                justify="space-between" 
                align="center"
                direction={{ base: "column", sm: "row" }}
                gap={4}
                >
                {/* Carousel Dots */}
                {/* <Box>
                    {renderDots()}
                </Box> */}
                <Flex align="center">
                  <Circle
                  size="40px"
                  bg={useColorModeValue("blue.100", "blue.800")}
                  color={useColorModeValue("blue.500", "blue.300")}
                  mr={4}
                  >
                  <Icon as={FaRegLightbulb} boxSize={5} />
                  </Circle>
                  
                  <VStack align="start" spacing={1}>
                  <Text
                      fontWeight="medium"
                      fontSize="sm"
                      color={useColorModeValue("blue.700", "blue.200")}
                  >
                      Looking for inspiration?
                  </Text>
                  
                  <Text
                      fontSize="sm"
                      color={useColorModeValue("blue.600", "blue.300")}
                  >
                      Browse through my portfolio to discover more innovative solutions and technical projects.
                  </Text>
                  </VStack>
              </Flex>
                
                {/* View All Projects Button */}
                <Button
                    as={RouterLink}
                    to="/projects"
                    size="md"
                    rightIcon={<MdArrowForward />}
                    variant="outline"
                    colorScheme="blue"
                    _hover={{
                    transform: 'translateY(-2px)',
                    boxShadow: 'sm'
                    }}
                >
                    Explore All Projects
                </Button>
                </Flex>
            </Box>
            </MotionBox>
            
            {/* Inspiration Note */}
            {/* <MotionBox
            mt={4}
            p={6}
            bg={useColorModeValue("blue.50", "blue.900")}
            borderRadius="xl"
            borderWidth="1px"
            borderColor={useColorModeValue("blue.100", "blue.700")}
            boxShadow="sm"
            // maxW="3xl"
            // mx="auto"
            variants={itemVariants}
            >
            <Flex align="center">
                <Circle
                size="40px"
                bg={useColorModeValue("blue.100", "blue.800")}
                color={useColorModeValue("blue.500", "blue.300")}
                mr={4}
                >
                <Icon as={FaRegLightbulb} boxSize={5} />
                </Circle>
                
                <VStack align="start" spacing={1}>
                <Text
                    fontWeight="medium"
                    fontSize="sm"
                    color={useColorModeValue("blue.700", "blue.200")}
                >
                    Looking for inspiration?
                </Text>
                
                <Text
                    fontSize="sm"
                    color={useColorModeValue("blue.600", "blue.300")}
                >
                    Browse through my portfolio to discover more innovative solutions and technical projects.
                </Text>
                </VStack>
            </Flex>
            </MotionBox> */}
        </MotionBox>
      </Box>
    );
  };
    
export default RelatedProjects;