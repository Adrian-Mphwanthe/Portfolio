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
  Button,
  Tooltip,
  Divider,
  Tag,
  Wrap,
  WrapItem,
  chakra,
  Circle
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaGithub, 
  FaExternalLinkAlt, 
  FaCalendarAlt, 
  FaCode
} from 'react-icons/fa';
import { 
  MdOutlineVerified, 
  MdOutlineCategory, 
  MdAccessTime,
  MdArrowBack
} from 'react-icons/md';

import BreadcrumbNav from '../../../components/Breadcrumb';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionImage = motion(Image);
const MotionTag = motion(Tag);

const ProjectHero = ({ breadcrumbItems, pageTitle, project }) => {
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
  
  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Status badge color mapping
  const statusColors = {
    "Completed": "green",
    "In-Progress": "orange",
    "Planning": "blue",
    "On Hold": "gray"
  };
  
  // Get color for status badge
  const statusColor = statusColors[project.status] || "gray";

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Breadcrumb */}
        <MotionBox variants={itemVariants}>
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
          // mb={8}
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
            direction={{ base: "column", lg: "row" }}
            position="relative"
            zIndex="1"
          >
            {/* Left column - Project info */}
            <Box
              width={{ base: "100%", lg: "50%" }}
              p={{ base: 8, md: 10 }}
              bg={cardBg}
              backdropFilter="blur(10px)"
            >
              <VStack 
                spacing={6} 
                align={{ base: "center", md: "start" }}
                textAlign={{ base: "center", md: "left" }}
              >
                <HStack>
                  <Button
                    as={RouterLink}
                    to="/projects"
                    size="sm"
                    leftIcon={<MdArrowBack />}
                    variant="ghost"
                    color={useColorModeValue("gray.600", "gray.400")}
                    _hover={{
                      bg: useColorModeValue("gray.100", "gray.700")
                    }}
                  >
                    All Projects
                  </Button>
                  
                  <MotionBadge
                    colorScheme={statusColor}
                    variant="subtle"
                    px={3}
                    py={1}
                    borderRadius="full"
                    textTransform="uppercase"
                    letterSpacing="wider"
                    fontSize="xs"
                    variants={itemVariants}
                  >
                    {project.status}
                  </MotionBadge>
                </HStack>
                
                <MotionHeading 
                  as="h1" 
                  fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
                  fontWeight="bold"
                  bgGradient={accentGradient}
                  bgClip="text"
                  lineHeight="1.2"
                  variants={itemVariants}
                >
                  {project.title}
                </MotionHeading>
                
                <MotionText 
                  fontSize={{ base: "md", md: "lg" }}
                  color={useColorModeValue("gray.600", "gray.300")}
                  maxW="xl"
                  variants={itemVariants}
                >
                  {project.description}
                </MotionText>
                
                {/* Project metadata */}
                <MotionBox
                  width="full"
                  variants={itemVariants}
                >
                  <Flex 
                    direction={{ base: "column", sm: "row" }}
                    justify="space-between"
                    align={{ base: "start", sm: "center" }}
                    bg={useColorModeValue("gray.50", "gray.800")}
                    p={4}
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor={useColorModeValue("gray.100", "gray.700")}
                  >
                    <HStack mb={{ base: 2, sm: 0 }}>
                      <Icon 
                        as={MdOutlineCategory} 
                        color={useColorModeValue("blue.500", "blue.300")} 
                      />
                      <Text fontSize="sm" fontWeight="medium">
                        Category:
                      </Text>
                      <Text fontSize="sm">
                        {project.category}
                      </Text>
                    </HStack>
                    
                    <HStack>
                      <Icon 
                        as={MdAccessTime} 
                        color={useColorModeValue("purple.500", "purple.300")} 
                      />
                      <Text fontSize="sm" fontWeight="medium">
                        Timeline:
                      </Text>
                      <Text fontSize="sm">
                        2023
                      </Text>
                    </HStack>
                  </Flex>
                </MotionBox>
                
                {/* Tags */}
                <MotionBox width="full" variants={itemVariants}>
                  <Text 
                    fontSize="sm" 
                    fontWeight="medium" 
                    mb={2}
                    color={useColorModeValue("gray.700", "gray.300")}
                  >
                    Technologies Used:
                  </Text>
                  <Wrap spacing={2}>
                    {project.tags.map((tag, index) => (
                      <WrapItem key={index}>
                        <MotionTag
                          size="md"
                          variant="subtle"
                          colorScheme="blue"
                          borderRadius="full"
                          px={3}
                          py={1}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1,
                            transition: { delay: 0.3 + (index * 0.1) }
                          }}
                        >
                          {tag}
                        </MotionTag>
                      </WrapItem>
                    ))}
                  </Wrap>
                </MotionBox>
                
                {/* Action buttons */}
                <HStack spacing={4} pt={2}>
                  <MotionBox variants={itemVariants}>
                    <Button
                      as="a"
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      colorScheme="blue"
                      size="md"
                      rightIcon={<Icon as={FaExternalLinkAlt} boxSize={4} />}
                      bgGradient={accentGradient}
                      _hover={{
                        bgGradient: accentGradient,
                        opacity: 0.9,
                        transform: 'translateY(-2px)',
                        boxShadow: 'lg'
                      }}
                    >
                      Live Demo
                    </Button>
                  </MotionBox>
                  
                  <MotionBox variants={itemVariants}>
                    <Button
                      as="a"
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      leftIcon={<Icon as={FaGithub} boxSize={5} />}
                      variant="outline"
                      size="md"
                      borderColor={useColorModeValue("gray.300", "gray.600")}
                      _hover={{
                        bg: useColorModeValue("gray.50", "gray.700"),
                        transform: 'translateY(-2px)',
                        boxShadow: 'md'
                      }}
                    >
                      Source Code
                    </Button>
                  </MotionBox>
                </HStack>
              </VStack>
            </Box>
            
            {/* Right column - Project image */}
            <Box
              width={{ base: "100%", lg: "50%" }}
              bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.8)")}
              backdropFilter="blur(10px)"
              borderLeftWidth={{ base: 0, lg: "1px" }}
              borderTopWidth={{ base: "1px", lg: 0 }}
              borderColor={glassBorder}
              position="relative"
              overflow="hidden"
            >
              <MotionBox
                height="100%"
                display="flex"
                alignItems="center"
                justifyContent="center"
                p={6}
                variants={imageVariants}
              >
                <Box
                  borderRadius="lg"
                  overflow="hidden"
                  boxShadow="xl"
                  borderWidth="1px"
                  borderColor={glassBorder}
                  width="100%"
                  height="100%"
                  maxH="400px"
                  position="relative"
                >
                  <MotionImage 
                    src={project.imageUrl} 
                    alt={project.title} 
                    objectFit="cover" 
                    width="100%"
                    height="100%"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Image overlay with project info */}
                  <Box
                    position="absolute"
                    bottom="0"
                    left="0"
                    right="0"
                    bg="rgba(0, 0, 0, 0.7)"
                    backdropFilter="blur(5px)"
                    p={4}
                    color="white"
                  >
                    <HStack justify="space-between">
                      <Badge colorScheme={statusColor} variant="solid">
                        {project.status}
                      </Badge>
                      
                      <HStack>
                        <Icon as={FaCode} boxSize={4} />
                        <Text fontSize="sm" fontWeight="medium">
                          {project.category}
                        </Text>
                      </HStack>
                    </HStack>
                  </Box>
                </Box>
              </MotionBox>
            </Box>
          </Flex>
          
          {/* Project highlights */}
          <MotionBox
            borderTopWidth="1px"
            borderColor={glassBorder}
            bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
            p={6}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <Flex 
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "start", md: "center" }}
              wrap="wrap"
              gap={4}
            >
              <HStack>
                <Circle
                  size="40px"
                  bg={useColorModeValue("blue.50", "blue.900")}
                  color={useColorModeValue("blue.500", "blue.300")}
                  borderWidth="1px"
                  borderColor={useColorModeValue("blue.100", "blue.700")}
                >
                  <Icon as={MdOutlineVerified} boxSize={5} />
                </Circle>
                <Box>
                  <Text fontWeight="medium">Verified Project</Text>
                  <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
                    Completed with industry best practices
                  </Text>
                </Box>
              </HStack>
              
              <Divider 
                orientation={{ base: "horizontal", md: "vertical" }}
                height={{ base: "auto", md: "40px" }}
                display={{ base: "none", md: "block" }}
              />
              
              <HStack>
                <Circle
                  size="40px"
                  bg={useColorModeValue("purple.50", "purple.900")}
                  color={useColorModeValue("purple.500", "purple.300")}
                  borderWidth="1px"
                  borderColor={useColorModeValue("purple.100", "purple.700")}
                >
                  <Icon as={FaCalendarAlt} boxSize={5} />
                </Circle>
                <Box>
                  <Text fontWeight="medium">Project Duration</Text>
                  <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
                    3 months from concept to completion
                  </Text>
                </Box>
              </HStack>
              
              <Divider 
                orientation={{ base: "horizontal", md: "vertical" }}
                height={{ base: "auto", md: "40px" }}
                display={{ base: "none", md: "block" }}
              />
              
              <HStack>
                <Circle
                  size="40px"
                  bg={useColorModeValue("green.50", "green.900")}
                  color={useColorModeValue("green.500", "green.300")}
                  borderWidth="1px"
                  borderColor={useColorModeValue("green.100", "green.700")}
                >
                  <Icon as={FaExternalLinkAlt} boxSize={5} />
                </Circle>
                <Box>
                  <Text fontWeight="medium">Client Satisfaction</Text>
                  <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
                    Exceeded expectations and delivered on time
                  </Text>
                </Box>
              </HStack>
            </Flex>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ProjectHero;