import { 
  Box, 
  Wrap, 
  WrapItem, 
  Tag, 
  useColorModeValue,
  HStack,
  Icon,
  Text,
  Flex,
  Badge,
  Tooltip,
  Container,
  VStack,
  Circle
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  FaCode, 
  FaLaptopCode, 
  FaNetworkWired, 
  FaDatabase, 
  FaMobileAlt, 
  FaRobot 
} from 'react-icons/fa';
import { MdOutlineCategory, MdFilterAlt } from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionWrap = motion(Wrap);
const MotionTag = motion(Tag);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

// Category icon mapping
const categoryIcons = {
  'All': MdOutlineCategory,
  'Apps': FaMobileAlt,
  'Web': FaCode,
  'Backend': FaDatabase,
  'AI': FaRobot,
  'Architecture': FaLaptopCode,
  'Business': MdOutlineCategory,
  'Network': FaNetworkWired
};

const ProjectCategories = ({ categories, activeCategory, onCategoryChange }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  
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
  const activeBg = useColorModeValue(
    "rgba(255, 255, 255, 0.9)", 
    "rgba(45, 55, 72, 0.9)"
  );
  const activeGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)", 
    "linear(to-r, blue.300, purple.400)"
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 15 
      }
    }
  };
  
  const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse"
    }
  };

  return (
    <Box w={"100%"}>
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        mb={4}
      >
        <MotionFlex
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          boxShadow="md"
          p={{ base: 3, md: 4 }}
          position="relative"
          overflow="hidden"
          direction="column"
          align="center"
          variants={itemVariants}
        >
          {/* Decorative elements */}
          <Box
            position="absolute"
            top="-30px"
            right="-30px"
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
            bottom="-20px"
            left="-20px"
            width="80px"
            height="80px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(25px)"
            zIndex="0"
          />
          
          {/* Header */}
          <HStack 
            spacing={2} 
            mb={4}
            position="relative"
            zIndex="1"
          >
            <MotionCircle
              size="32px"
              bg={useColorModeValue("blue.50", "blue.900")}
              color={useColorModeValue("blue.500", "blue.300")}
              borderWidth="1px"
              borderColor={useColorModeValue("blue.100", "blue.700")}
              boxShadow="sm"
              animate={pulseAnimation}
            >
              <Icon as={MdFilterAlt} boxSize={4} />
            </MotionCircle>
            
            <Text
              fontSize="sm"
              fontWeight="medium"
              color={useColorModeValue("gray.700", "gray.200")}
            >
              Filter Projects by Category
            </Text>
            
            <MotionBadge
              colorScheme="blue"
              variant="subtle"
              borderRadius="full"
              ml={2}
              fontSize="xs"
            >
              {categories.length} Categories
            </MotionBadge>
          </HStack>
          
          {/* Categories */}
          <MotionWrap 
            justify="center" 
            spacing={{ base: 2, md: 3 }}
            position="relative"
            zIndex="1"
            variants={containerVariants}
          >
            {categories.map((category, index) => {
              const isActive = activeCategory === category;
              const CategoryIcon = categoryIcons[category] || MdOutlineCategory;
              
              return (
                <WrapItem key={category}>
                  <Tooltip 
                    label={`View ${category} Projects`} 
                    placement="top"
                    hasArrow
                  >
                    <MotionTag
                      size="lg"
                      px={4}
                      py={2}
                      borderRadius="full"
                      cursor="pointer"
                      display="flex"
                      alignItems="center"
                      bg={isActive ? activeBg : "transparent"}
                      color={isActive ? 
                        useColorModeValue("blue.600", "blue.300") : 
                        useColorModeValue("gray.600", "gray.300")
                      }
                      fontWeight={isActive ? "medium" : "normal"}
                      boxShadow={isActive ? "md" : "none"}
                      borderWidth="1px"
                      borderColor={isActive ? 
                        useColorModeValue("blue.200", "blue.700") : 
                        glassBorder
                      }
                      position="relative"
                      _hover={{
                        bg: useColorModeValue("white", "gray.700"),
                        transform: 'translateY(-2px)',
                        boxShadow: 'sm'
                      }}
                      onClick={() => onCategoryChange(category)}
                      variants={itemVariants}
                      custom={index}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15
                      }}
                    >
                      {/* Active indicator */}
                      {isActive && (
                        <Box
                          position="absolute"
                          bottom="-1px"
                          left="20%"
                          right="20%"
                          height="2px"
                          bgGradient={activeGradient}
                          borderRadius="full"
                        />
                      )}
                      
                      <Circle
                        size="24px"
                        bg={isActive ? 
                          useColorModeValue("blue.50", "blue.900") : 
                          useColorModeValue("gray.100", "gray.700")
                        }
                        color={isActive ? 
                          useColorModeValue("blue.500", "blue.300") : 
                          useColorModeValue("gray.500", "gray.400")
                        }
                        mr={2}
                      >
                        <Icon as={CategoryIcon} boxSize={3} />
                      </Circle>
                      
                      {category}
                      
                      {/* Count badge - optional, can be added if you have category counts */}
                      {/* <Badge 
                        ml={2} 
                        colorScheme={isActive ? "blue" : "gray"} 
                        variant="subtle" 
                        borderRadius="full"
                        fontSize="xs"
                      >
                        {categoryCount[category] || 0}
                      </Badge> */}
                    </MotionTag>
                  </Tooltip>
                </WrapItem>
              );
            })}
          </MotionWrap>
        </MotionFlex>
      </MotionBox>
    </Box>
  );
};

export default ProjectCategories;