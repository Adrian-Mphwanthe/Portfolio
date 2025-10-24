import { useState, useEffect } from 'react';
import {
  Box,
  Text,
  VStack,
  HStack,
  Image,
  useColorModeValue,
  Tag,
  Wrap,
  WrapItem,
  Flex,
  Icon,
  Badge,
  LinkBox,
  LinkOverlay,
  Heading,
  Avatar,
  Tooltip,
  useDisclosure,
  chakra
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { FaRegClock, FaRegBookmark, FaRegEye, FaShare } from 'react-icons/fa';
import { MdOutlineCategory, MdDateRange } from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionImage = motion(Image);
const MotionLinkBox = motion(LinkBox);

const BlogCard = ({ post }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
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
  
  // Animation variants
  const cardVariants = {
    initial: { 
      opacity: 0, 
      y: 20,
      scale: 0.98
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      y: -8,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { 
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };
  
  const imageVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  };
  
  // Custom styled heading with decorative elements
  const StyledHeading = chakra(MotionHeading, {
    baseStyle: {
      position: "relative",
      _after: {
        content: '""',
        position: "absolute",
        bottom: "-8px",
        left: "0",
        width: "40px",
        height: "3px",
        borderRadius: "full"
      }
    }
  });

  return (
    <MotionLinkBox
      initial="initial"
      animate="animate"
      whileHover="hover"
      variants={cardVariants}
      height="100%"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box
        position="relative" 
        overflow="hidden"
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderWidth="1px"
        borderColor={glassBorder}
        boxShadow="lg"
        borderRadius="xl"
        height="100%"
        transition="all 0.3s ease"
      >
        {/* Decorative elements */}
        <Box
          position="absolute"
          top="-50px"
          right="-50px"
          width="100px"
          height="100px"
          borderRadius="full"
          bg="blue.400"
          opacity="0.1"
          filter="blur(30px)"
          zIndex="0"
        />
        
        <Box
          position="absolute"
          bottom="-30px"
          left="-30px"
          width="80px"
          height="80px"
          borderRadius="full"
          bg="purple.500"
          opacity="0.1"
          filter="blur(25px)"
          zIndex="0"
        />
        
        {/* Image Section */}
        <Box
          position="relative"
          height="200px"
          overflow="hidden"
          borderTopRadius="xl"
        >
          <MotionImage
            src={post.imageUrl}
            alt={post.title}
            objectFit="cover"
            width="100%"
            height="100%"
            variants={imageVariants}
          />
          
          {/* Overlay with category badge */}
          <Flex
            position="absolute"
            top={0}
            left={0}
            right={0}
            p={4}
            justify="space-between"
            align="flex-start"
          >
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
              {post.category}
            </Badge>
            
            <Tooltip label="Bookmark this article" placement="top">
              <Box
                as="button"
                aria-label="Bookmark"
                bg={useColorModeValue("rgba(255, 255, 255, 0.85)", "rgba(26, 32, 44, 0.85)")}
                color={useColorModeValue("gray.600", "gray.300")}
                borderRadius="full"
                p={2}
                backdropFilter="blur(4px)"
                boxShadow="sm"
                opacity={isHovered ? 1 : 0}
                transform={isHovered ? "translateY(0)" : "translateY(10px)"}
                transition="all 0.3s ease"
                _hover={{
                  color: useColorModeValue("blue.500", "blue.300")
                }}
              >
                <Icon as={FaRegBookmark} boxSize={4} />
              </Box>
            </Tooltip>
          </Flex>
        </Box>
        
        {/* Content Section */}
        <VStack
          p={5}
          spacing={4}
          align="flex-start"
          position="relative"
          zIndex="1"
          bg={cardBg}
          height="calc(100% - 200px)"
        >
          {/* Date and Reading Time */}
          <HStack spacing={4} width="100%">
            <HStack spacing={1} fontSize="xs" color={useColorModeValue("gray.600", "gray.400")}>
              <Icon as={MdDateRange} />
              <Text>{post.date}</Text>
            </HStack>
            
            <HStack spacing={1} fontSize="xs" color={useColorModeValue("gray.600", "gray.400")}>
              <Icon as={FaRegClock} />
              <Text>5 min read</Text>
            </HStack>
          </HStack>
          
          {/* Title */}
          <StyledHeading
            as="h3"
            fontSize="xl"
            fontWeight="700"
            lineHeight="1.3"
            noOfLines={2}
            _after={{
              bgGradient: accentGradient
            }}
          >
            <LinkOverlay as={RouterLink} to={`/blog/${post.id}`}>
              {post.title}
            </LinkOverlay>
          </StyledHeading>
          
          {/* Excerpt */}
          <Text 
            fontSize="sm" 
            color={useColorModeValue("gray.600", "gray.300")}
            noOfLines={3}
            flex="1"
          >
            {post.excerpt}
          </Text>
          
          {/* Tags */}
          <Wrap spacing={2} mb={2}>
            {post.tags.map((tag, index) => (
              <WrapItem key={index}>
                <Tag 
                  colorScheme="blue"
                  variant="subtle"
                  size="sm" 
                  fontSize="xs"
                  borderRadius="full"
                  px={2}
                  py={1}
                >
                  {tag}
                </Tag>
              </WrapItem>
            ))}
          </Wrap>
          
          {/* Footer */}
          <Flex
            width="100%"
            justify="space-between"
            align="center"
            pt={3}
            mt="auto"
            borderTopWidth="1px"
            borderColor={useColorModeValue("gray.100", "gray.700")}
          >
            <HStack>
              <Avatar 
                size="xs" 
                name="Adrian Mphwanthe" 
                src="/path-to-avatar.jpg" 
                bg={useColorModeValue("blue.500", "blue.400")}
              />
              <Text fontSize="xs" fontWeight="medium">
                Adrian Mphwanthe
              </Text>
            </HStack>
            
            <HStack spacing={3}>
              <Tooltip label="Views" placement="top">
                <HStack spacing={1} fontSize="xs" color={useColorModeValue("gray.500", "gray.400")}>
                  <Icon as={FaRegEye} />
                  <Text>124</Text>
                </HStack>
              </Tooltip>
              
              <Tooltip label="Share" placement="top">
                <Box
                  as="button"
                  aria-label="Share"
                  color={useColorModeValue("gray.500", "gray.400")}
                  _hover={{
                    color: useColorModeValue("blue.500", "blue.300")
                  }}
                >
                  <Icon as={FaShare} boxSize={3} />
                </Box>
              </Tooltip>
            </HStack>
          </Flex>
        </VStack>
      </Box>
    </MotionLinkBox>
  );
};

export default BlogCard;