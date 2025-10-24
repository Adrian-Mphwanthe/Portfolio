import { useState, useEffect } from 'react';
import {
  Box,
  Text,
  VStack,
  HStack,
  Icon,
  Image,
  useColorModeValue,
  Button,
  Flex,
  Circle,
  SimpleGrid,
  Wrap,
  WrapItem,
  Tag,
  Badge,
  Heading,
  Container,
  Divider,
  useBreakpointValue,
  IconButton,
  Tooltip,
  chakra
} from '@chakra-ui/react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { 
  MdArrowOutward, 
  MdAddCircle, 
  MdChevronLeft, 
  MdChevronRight,
  MdCode,
  MdOutlineBusinessCenter,
  MdOutlineDevices
} from 'react-icons/md';
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import { BiCodeAlt, BiNetworkChart, BiServer } from 'react-icons/bi';
import { projectsData } from '../../../data/projectsData';
import { useInView } from 'react-intersection-observer';

// Get first 3 projects for preview
const projects = projectsData.slice(0, 3);

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionButton = motion(Button);
const MotionIconButton = motion(IconButton);

// Enhanced Start Project CTA with glassmorphic design
export const StartProjectCTA = () => {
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
          Ready to Build Something Extraordinary?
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
          Let's collaborate and turn your ideas into reality. Whether you need a cutting-edge software solution, 
          network infrastructure, or strategic business guidance, I'm here to help you succeed.
        </MotionText>
        
        <HStack spacing={4} pt={2} variants={itemVariants}>
          <MotionButton
            as={RouterLink}
            to="/contact"
            leftIcon={<Icon as={MdAddCircle} boxSize={5}/>}
            size="lg"
            colorScheme={"blue"}
            fontWeight="600"
            borderRadius="full"
            boxShadow="xl"
            px={8}
            py={6}
            bgGradient={accentGradient}
            // color="white"
            _hover={{
              bgGradient: accentGradient,
              opacity: 0.9,
              transform: 'translateY(-2px)',
              boxShadow: '2xl'
            }}
            _active={{
              transform: 'translateY(0)',
              boxShadow: 'xl'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            variants={itemVariants}
          >
            Start a Project
          </MotionButton>
        </HStack>
        
        <MotionFlex 
          wrap="wrap" 
          justify="center" 
          gap={4} 
          mt={2}
          variants={itemVariants}
        >
          <Tag 
            size="sm" 
            colorScheme="blue" 
            borderRadius="full"
            px={3}
            py={1}
          >
            <Icon as={BiCodeAlt} mr={1} />
            Software Development
          </Tag>
          <Tag 
            size="sm" 
            colorScheme="purple" 
            borderRadius="full"
            px={3}
            py={1}
          >
            <Icon as={BiNetworkChart} mr={1} />
            Network Solutions
          </Tag>
          <Tag 
            size="sm" 
            colorScheme="green" 
            borderRadius="full"
            px={3}
            py={1}
          >
            <Icon as={MdOutlineBusinessCenter} mr={1} />
            Business Strategy
          </Tag>
        </MotionFlex>
      </VStack>
    </MotionBox>
  );
};

// Enhanced project card with glassmorphic design
const ProjectCard = ({ project, isActive, index, totalProjects }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  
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
    'Apps': MdOutlineDevices,
    'Business': MdOutlineBusinessCenter,
    'Development': BiCodeAlt,
    'Infrastructure': BiServer
  };
  
  // Status color mapping
  const statusColors = {
    'Completed': 'green',
    'In-Progress': 'orange',
    'Planning': 'blue',
    'Concept': 'purple'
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
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      position="relative"
      _hover={{
        boxShadow: "xl",
        transform: "translateY(-5px)"
      }}
    >
      {/* Project number indicator */}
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
          {index + 1}/{totalProjects}
        </Badge>
      </Box>
      
      {/* Project status */}
      <Box
        position="absolute"
        top={4}
        right={4}
        zIndex={"4"}
      >
        <Badge
          colorScheme={statusColors[project.status] || 'gray'}
          fontSize="xs"
          fontWeight="bold"
          borderRadius="full"
          px={3}
          py={1}
          boxShadow="sm"
          backdropFilter="blur(16px)"
        >
          {project.status}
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
          src={project.imageUrl}
          alt={project.title}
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
            backdropFilter="10px"
            borderRadius="full"
            px={3}
            py={1}
            boxShadow="sm"
          >
            <Icon 
              as={categoryIcons[project.category] || MdCode} 
              mr={2} 
              color={useColorModeValue("blue.500", "blue.300")} 
            />
            <Text fontSize="xs" fontWeight="bold">
              {project.category}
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
        backdropFilter="10px"
      >
        <Heading
          as="h3"
          fontSize="xl"
          fontWeight="bold"
          color={useColorModeValue("gray.800", "white")}
          noOfLines={1}
        >
          {project.title}
        </Heading>
        
        <Text 
          fontSize="md" 
          color={useColorModeValue("gray.600", "gray.300")}
          noOfLines={3}
          lineHeight="tall"
        >
          {project.description}
        </Text>
        
        <Wrap spacing={2} mt={2}>
          {project.tags.map((tag, idx) => (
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
        
        <HStack spacing={3} mt={2}>
          <Tooltip label="View Project Details">
            <MotionButton
              as={RouterLink}
              to={`/projects/${project.id}`}
              size="sm"
              variant="solid"
              colorScheme="blue"
              rightIcon={<MdArrowOutward />}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Details
            </MotionButton>
          </Tooltip>
          
          <Tooltip label="View Source Code">
            <IconButton
              icon={<FaGithub />}
              size="sm"
              variant="ghost"
              aria-label="View Source Code"
              isDisabled={project.private}
            />
          </Tooltip>
          
          <Tooltip label="View Live Demo">
            <IconButton
              icon={<FaExternalLinkAlt />}
              size="sm"
              variant="ghost"
              aria-label="View Live Demo"
              isDisabled={!project.liveUrl}
            />
          </Tooltip>
        </HStack>
      </VStack>
    </MotionFlex>
  );
};

// Main ProjectsPreview component
const ProjectsPreview = () => {
  const [currentProject, setCurrentProject] = useState(0);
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
    
    // Auto-advance projects
    useEffect(() => {
      let interval;
      if (isAutoPlaying) {
        interval = setInterval(() => {
          setCurrentProject((prev) => (prev + 1) % projects.length);
        }, 5000);
      }
      return () => clearInterval(interval);
    }, [isAutoPlaying]);
    
    // Pause auto-play on hover
    const handleMouseEnter = () => setIsAutoPlaying(false);
    const handleMouseLeave = () => setIsAutoPlaying(true);
    
    // Navigation functions
    const goToPrevious = () => {
      setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
    };
    
    const goToNext = () => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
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
      <Box w="100%">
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
                  colorScheme="gray" 
                  px={3} 
                  py={1} 
                  borderRadius="full" 
                  textTransform="uppercase"
                  letterSpacing="wider"
                  fontWeight="bold"
                  fontSize="xs"
                >
                  Featured Work
                </Badge> */}
                <Text 
                  textAlign="center" 
                  lineHeight="1.25rem"
                  color={useColorModeValue('gray.500', 'gray.300')} 
                  borderRadius="full" 
                  fontWeight="600"
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  as={MotionText}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Featured Work
                </Text>
                
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  textAlign="center"
                  bgGradient={accentGradient}
                  bgClip="text"
                  variants={itemVariants}
                >
                  Recent Projects
                </MotionHeading>
                
                <Text
                  fontSize="md"
                  textAlign="center"
                  color={useColorModeValue("gray.600", "gray.400")}
                  maxW="2xl"
                  mt={2}
                >
                  A showcase of my latest work across software development, network engineering, and business solutions.
                </Text>
              </VStack>
            </MotionBox>
            
            {/* Projects carousel */}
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
                  aria-label="Previous project"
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
                
                {/* Projects */}
                <Box width="100%" px={{ base: 6, md: 12 }}>
                  <AnimatePresence mode="wait">
                    <ProjectCard 
                      key={currentProject}
                      project={projects[currentProject]}
                      isActive={true}
                      index={currentProject}
                      totalProjects={projects.length}
                    />
                  </AnimatePresence>
                </Box>
                
                {/* Next button */}
                <MotionIconButton
                  icon={<MdChevronRight size={24} />}
                  aria-label="Next project"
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
                {projects.map((_, index) => (
                  <MotionBox
                    key={index}
                    as="button"
                    width={index === currentProject ? "10px" : "8px"}
                    height={index === currentProject ? "10px" : "8px"}
                    borderRadius="full"
                    bg={index === currentProject 
                      ? useColorModeValue("blue.500", "blue.400") 
                      : useColorModeValue("gray.300", "gray.600")}
                    onClick={() => setCurrentProject(index)}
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
                Showing {projects.length} of {projectsData.length} projects
              </Text>
              
              <MotionButton
                as={RouterLink}
                to="/projects"
                rightIcon={<MdArrowOutward />}
                colorScheme="blue"
                variant="outline"
                size="sm"
                borderRadius="full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Projects
              </MotionButton>
            </Flex>
          </MotionBox>
        </MotionBox>
        
        {/* CTA Section */}
        <Box mt={2}>
          <StartProjectCTA />
        </Box>
      </Box>
    );
  };
  
  export default ProjectsPreview;