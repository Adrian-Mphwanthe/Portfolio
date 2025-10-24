import {
  Box,
  Text,
  VStack,
  Image,
  Tag,
  useColorModeValue,
  Wrap,
  WrapItem,
  Flex,
  Icon,
  Badge,
  HStack,
  Tooltip,
  Heading,
  Circle,
  Divider
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  FaExternalLinkAlt, 
  FaGithub, 
  FaCode 
} from 'react-icons/fa';
import { 
  MdOutlineVerified, 
  MdOutlineCategory, 
  MdOutlineTimer,
  MdArrowForward
} from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionVStack = motion(VStack);
const MotionText = motion(Text);
const MotionImage = motion(Image);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  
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
  
  // Status color mapping
  const statusColors = {
    "Completed": "green",
    "In-Progress": "orange",
    "Planning": "blue",
    "On Hold": "gray"
  };
  
  // Get status color based on project status
  const getStatusColor = (status) => {
    return statusColors[status] || "gray";
  };
  
  // Animation variants
  const cardVariants = {
    initial: { 
      opacity: 0, 
      y: 20,
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
    },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5 
      }
    },
    hover: { 
      y: -8,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 15 
      }
    }
  };
  
  const imageVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { 
        duration: 0.3 
      }
    }
  };
  
  const badgeVariants = {
    initial: { opacity: 0, scale: 0 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        delay: 0.2,
        type: "spring", 
        stiffness: 500, 
        damping: 15 
      }
    }
  };
  
  const arrowVariants = {
    initial: { x: 0 },
    hover: { 
      x: 5,
      transition: { 
        repeat: Infinity, 
        repeatType: "reverse", 
        duration: 0.6 
      }
    }
  };

  return (
    <MotionVStack
      as={RouterLink}
      to={`/projects/${project.id}`}
      position="relative"
      overflow="hidden"
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={glassBorder}
      boxShadow="md"
      height="full"
      spacing={0}
      initial="initial"
      animate="animate"
      whileHover="hover"
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="group"
    >
      {/* Project status badge */}
      <MotionBadge
        position="absolute"
        top={4}
        right={4}
        zIndex={2}
        px={3}
        py={1}
        borderRadius="full"
        bg={useColorModeValue(`${getStatusColor(project.status)}.50`, `${getStatusColor(project.status)}.900`)}
        color={useColorModeValue(`${getStatusColor(project.status)}.600`, `${getStatusColor(project.status)}.200`)}
        fontWeight="medium"
        fontSize="xs"
        textTransform="uppercase"
        letterSpacing="wider"
        boxShadow="sm"
        borderWidth="1px"
        borderColor={useColorModeValue(`${getStatusColor(project.status)}.100`, `${getStatusColor(project.status)}.700`)}
        display="flex"
        alignItems="center"
        variants={badgeVariants}
      >
        <Icon as={MdOutlineTimer} mr={1} boxSize={3} />
        {project.status}
      </MotionBadge>
      
      {/* Image container */}
      <Box
        width="full"
        height= "240px"
        position="relative"
        overflow="hidden"
      >
        {/* Category indicator */}
        <MotionBadge
          position="absolute"
          top={4}
          left={4}
          zIndex={2}
          px={3}
          py={1}
          borderRadius="full"
          bg={useColorModeValue("blue.50", "blue.900")}
          color={useColorModeValue("blue.600", "blue.200")}
          fontWeight="medium"
          fontSize="xs"
          boxShadow="sm"
          borderWidth="1px"
          borderColor={useColorModeValue("blue.100", "blue.700")}
          display="flex"
          alignItems="center"
          variants={badgeVariants}
        >
          <Icon as={MdOutlineCategory} mr={1} boxSize={3} />
          {project.category}
        </MotionBadge>
        
        {/* Project image with overlay */}
        <Box position="relative" width="full" height="full" p={3}>
          <MotionImage
            src={project.imageUrl}
            alt={project.title}
            objectFit="cover"
            width="100%"
            height="100%"
            borderRadius="lg"
            boxShadow="md"
            variants={imageVariants}
          />
          
          {/* Hover overlay */}
          <Box
            position="absolute"
            top={3}
            left={3}
            right={3}
            bottom={3}
            borderRadius="lg"
            bg="linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)"
            opacity={isHovered ? 1 : 0}
            transition="opacity 0.3s ease"
            display="flex"
            alignItems="flex-end"
            p={4}
          >
            <HStack spacing={3}>
              <Tooltip label="View Project Details" placement="top">
                <MotionCircle
                  size="40px"
                  bg="rgba(255, 255, 255, 0.2)"
                  color="white"
                  backdropFilter="blur(5px)"
                  borderWidth="1px"
                  borderColor="rgba(255, 255, 255, 0.3)"
                  _groupHover={{ transform: 'scale(1.1)' }}
                  transition="all 0.2s"
                >
                  <Icon as={MdArrowForward} boxSize={5} />
                </MotionCircle>
              </Tooltip>
              
              {project.githubUrl && (
                <Tooltip label="View Source Code" placement="top">
                  <MotionCircle
                    as="a"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="40px"
                    bg="rgba(255, 255, 255, 0.2)"
                    color="white"
                    backdropFilter="blur(5px)"
                    borderWidth="1px"
                    borderColor="rgba(255, 255, 255, 0.3)"
                    _groupHover={{ transform: 'scale(1.1)' }}
                    transition="all 0.2s"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Icon as={FaGithub} boxSize={5} />
                  </MotionCircle>
                </Tooltip>
              )}
              
              {project.liveUrl && (
                <Tooltip label="View Live Demo" placement="top">
                  <MotionCircle
                    as="a"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="40px"
                    bg="rgba(255, 255, 255, 0.2)"
                    color="white"
                    backdropFilter="blur(5px)"
                    borderWidth="1px"
                    borderColor="rgba(255, 255, 255, 0.3)"
                    _groupHover={{ transform: 'scale(1.1)' }}
                    transition="all 0.2s"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Icon as={FaExternalLinkAlt} boxSize={4} />
                  </MotionCircle>
                </Tooltip>
              )}
            </HStack>
          </Box>
        </Box>
      </Box>

      {/* Content section */}
      <VStack
        p={5}
        spacing={4}
        alignItems="flex-start"
        justifyContent="start"
        // h="full"
        bg={cardBg}
        backdropFilter="blur(10px)"
        borderTopWidth="1px"
        borderColor={glassBorder}
        position="relative"
        zIndex={1}
      >
        <VStack
          spacing={2}
          alignItems="flex-start"
          justifyContent="center"
          width="full"
        >
          <Heading  
            as="h3"
            fontSize="xl"
            fontWeight="600"
            color={useColorModeValue('gray.800', 'white')}
            noOfLines={1}
            bgGradient={isHovered ? accentGradient : "none"}
            bgClip={isHovered ? "text" : "none"}
            transition="all 0.3s ease"
          >
            {project.title}
          </Heading>
          
          <MotionText 
            fontSize="sm" 
            color={useColorModeValue('gray.600', 'gray.300')}
            noOfLines={3}
            lineHeight="tall"
          >
            {project.description}
          </MotionText>
        </VStack>
        
        <Divider borderColor={glassBorder} />
        
        <Flex width="full" justify="space-between" align="center">
          <Wrap spacing={1}>
            {project.tags.slice(0, 3).map((tag, index) => (
              <WrapItem key={index}>
                <Tag 
                  colorScheme="gray" 
                  size="sm" 
                  fontSize="xs"
                  textTransform="uppercase"
                  px={2}
                  py={1}
                  borderRadius="md"
                  bg={useColorModeValue('gray.100', 'gray.700')}
                  color={useColorModeValue('gray.700', 'gray.300')}
                  borderWidth="1px"
                  borderColor={useColorModeValue('gray.200', 'gray.600')}
                >
                  <Icon as={FaCode} boxSize={2} mr={1} />
                  {tag}
                </Tag>
              </WrapItem>
            ))}
          </Wrap>
          
          <MotionFlex
            align="center"
            color={useColorModeValue("blue.500", "blue.300")}
            fontWeight="medium"
            fontSize="sm"
          >
            <MotionText mr={1}>View Details</MotionText>
            <MotionBox variants={arrowVariants}>
              <Icon as={MdArrowForward} boxSize={4} />
            </MotionBox>
          </MotionFlex>
        </Flex>
      </VStack>
    </MotionVStack>
  );
};

export default ProjectCard;