import { useState, useEffect } from 'react';
import { 
  Box, 
  useColorModeValue, 
  Wrap, 
  WrapItem, 
  Tag, 
  Flex, 
  Icon, 
  Text, 
  HStack, 
  VStack,
  Circle,
  Tooltip,
  Badge,
  Heading,
  Container,
  Divider
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaCode, 
  FaLightbulb, 
  FaChartLine, 
  FaLaptopCode, 
  FaNetworkWired, 
  FaRobot, 
  FaDatabase, 
  FaMobileAlt 
} from 'react-icons/fa';
import { MdFilterList, MdCategory } from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionWrap = motion(Wrap);
const MotionTag = motion(Tag);
const MotionCircle = motion(Circle);

// Category data with icons and colors
const categoryIcons = {
  "All": { icon: MdFilterList, color: "gray" },
  "Development": { icon: FaCode, color: "blue" },
  "Innovation": { icon: FaLightbulb, color: "yellow" },
  "Business": { icon: FaChartLine, color: "green" },
  "Tech": { icon: FaLaptopCode, color: "purple" },
  "Networking": { icon: FaNetworkWired, color: "cyan" },
  "AI": { icon: FaRobot, color: "pink" },
  "Database": { icon: FaDatabase, color: "orange" },
  "Mobile": { icon: FaMobileAlt, color: "red" }
};

const BlogCategories = ({ categories, activeCategory, onCategoryChange }) => {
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
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };
  
  const tagVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 }
    },
    active: {
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1 }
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
        {/* Main Glassmorphic Container */}
        <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          boxShadow="lg"
          overflow="hidden"
          position="relative"
          variants={itemVariants}
        >
          {/* Decorative elements */}
          <Box
            position="absolute"
            top="-50px"
            right="-50px"
            width="150px"
            height="150px"
            borderRadius="full"
            bg="blue.400"
            opacity="0.1"
            filter="blur(40px)"
            zIndex="0"
          />
          
          <Box
            position="absolute"
            bottom="-30px"
            left="-30px"
            width="100px"
            height="100px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(30px)"
            zIndex="0"
          />
          
          {/* Header Section */}
          <MotionFlex
            p={6}
            align="center"
            justify="space-between"
            borderBottomWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            bg={useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(26, 32, 44, 0.5)")}
            variants={itemVariants}
          >
            <HStack spacing={3}>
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
              >
                <Icon as={MdCategory} boxSize={5} />
              </MotionCircle>
              
              <VStack spacing={0} align="start">
                <Text
                  fontSize="xs"
                  fontWeight="medium"
                  color={useColorModeValue("gray.500", "gray.400")}
                  textTransform="uppercase"
                  letterSpacing="wider"
                >
                  Browse By
                </Text>
                
                <Heading
                  as="h3"
                  fontSize="xl"
                  fontWeight="600"
                  color={useColorModeValue("gray.800", "white")}
                >
                  Categories
                </Heading>
              </VStack>
            </HStack>
            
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
              {categories.length} Categories
            </Badge>
          </MotionFlex>
          
          {/* Categories Section */}
          <Box
            p={6}
            position="relative"
            zIndex="1"
          >
            <MotionWrap 
              spacing={4} 
              justify="center"
              variants={containerVariants}
            >
              {categories.map((category, index) => {
                const isActive = category === activeCategory;
                const categoryInfo = categoryIcons[category] || categoryIcons["All"];
                
                return (
                  <WrapItem key={category}>
                    <Tooltip 
                      label={`Filter by ${category}`} 
                      placement="top"
                      hasArrow
                    >
                      <MotionTag
                        size="lg"
                        height="auto"
                        py={2}
                        px={4}
                        borderRadius="full"
                        cursor="pointer"
                        variants={tagVariants}
                        animate={isActive ? "active" : "visible"}
                        whileTap="tap"
                        onClick={() => onCategoryChange(category)}
                        position="relative"
                        overflow="hidden"
                        transition="all 0.3s"
                        bg={isActive 
                          ? useColorModeValue(`${categoryInfo.color}.50`, `${categoryInfo.color}.900`) 
                          : useColorModeValue("white", "gray.800")
                        }
                        color={isActive 
                          ? useColorModeValue(`${categoryInfo.color}.600`, `${categoryInfo.color}.200`) 
                          : useColorModeValue("gray.600", "gray.300")
                        }
                        borderWidth="1px"
                        borderColor={isActive 
                          ? useColorModeValue(`${categoryInfo.color}.200`, `${categoryInfo.color}.700`) 
                          : useColorModeValue("gray.200", "gray.700")
                        }
                        boxShadow={isActive ? "md" : "sm"}
                        _hover={{
                          bg: useColorModeValue(
                            isActive ? `${categoryInfo.color}.50` : "gray.50",
                            isActive ? `${categoryInfo.color}.900` : "gray.700"
                          ),
                          transform: 'translateY(-2px)',
                          boxShadow: 'md'
                        }}
                      >
                        {/* Background glow effect for active item */}
                        {isActive && (
                          <Box
                            position="absolute"
                            top="50%"
                            left="50%"
                            transform="translate(-50%, -50%)"
                            width="120%"
                            height="120%"
                            borderRadius="full"
                            bg={`${categoryInfo.color}.400`}
                            opacity="0.15"
                            filter="blur(8px)"
                            zIndex="0"
                          />
                        )}
                        
                        <HStack spacing={2} position="relative" zIndex="1">
                          <Icon 
                            as={categoryInfo.icon} 
                            boxSize={4} 
                            color={isActive 
                              ? useColorModeValue(`${categoryInfo.color}.500`, `${categoryInfo.color}.300`) 
                              : useColorModeValue("gray.400", "gray.500")
                            }
                          />
                          <Text fontWeight={isActive ? "600" : "500"}>
                            {category}
                          </Text>
                          
                          {/* Count badge - could be dynamic in a real app */}
                          {isActive && (
                            <Badge
                              borderRadius="full"
                              px={2}
                              fontSize="xs"
                              colorScheme={categoryInfo.color}
                              ml={1}
                            >
                              {Math.floor(Math.random() * 10) + 1}
                            </Badge>
                          )}
                        </HStack>
                      </MotionTag>
                    </Tooltip>
                  </WrapItem>
                );
              })}
            </MotionWrap>
          </Box>
          
          {/* Footer Section */}
          <MotionFlex
            p={4}
            align="center"
            justify="center"
            borderTopWidth="1px"
            borderColor={glassBorder}
            bg={useColorModeValue("rgba(255, 255, 255, 0.3)", "rgba(26, 32, 44, 0.3)")}
            variants={itemVariants}
          >
            <Text
              fontSize="xs"
              color={useColorModeValue("gray.600", "gray.400")}
              fontStyle="italic"
            >
              Currently viewing: <Text as="span" fontWeight="bold" color={useColorModeValue("blue.600", "blue.300")}>{activeCategory}</Text> articles
            </Text>
          </MotionFlex>
        </MotionBox>
        
        {/* Category Description Card - Optional */}
        {activeCategory !== "All" && (
          <MotionBox
            mt={2}
            p={5}
            bg={useColorModeValue("blue.50", "blue.900")}
            borderRadius="xl"
            borderWidth="1px"
            borderColor={useColorModeValue("blue.100", "blue.700")}
            boxShadow="sm"
            variants={itemVariants}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: 0.3, duration: 0.4 }
            }}
          >
            <Flex align="center">
              <Circle
                size="40px"
                bg={useColorModeValue("blue.100", "blue.800")}
                color={useColorModeValue("blue.500", "blue.300")}
                mr={4}
              >
                <Icon 
                  as={categoryIcons[activeCategory]?.icon || categoryIcons["All"].icon} 
                  boxSize={5} 
                />
              </Circle>
              
              <VStack align="start" spacing={1}>
                <Text
                  fontWeight="medium"
                  fontSize="sm"
                  color={useColorModeValue("blue.700", "blue.200")}
                >
                  {activeCategory} Articles
                </Text>
                
                <Text
                  fontSize="sm"
                  color={useColorModeValue("blue.600", "blue.300")}
                >
                  Explore my insights and tutorials related to {activeCategory.toLowerCase()}.
                </Text>
              </VStack>
            </Flex>
          </MotionBox>
        )}
      </MotionBox>
    </Box>
  );
};

export default BlogCategories;