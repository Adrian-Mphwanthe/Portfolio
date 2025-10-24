import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Badge,
  SimpleGrid,
  Circle,
  Divider,
  Button,
  Tooltip,
  Image,
  Grid,
  GridItem,
  Tag,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaCode, 
  FaBook, 
  FaHiking, 
  FaChess, 
  FaMusic, 
  FaCamera, 
  FaPlane, 
  FaGamepad, 
  FaLaptopCode, 
  FaGraduationCap, 
  FaPodcast, 
  FaRunning
} from 'react-icons/fa';
import { 
  MdExplore, 
  MdSportsBasketball, 
  MdPhotoCamera, 
  MdMusicNote, 
  MdLocalLibrary, 
  MdDevices, 
  MdExpandMore, 
  MdInfoOutline
} from 'react-icons/md';

// Import hobby images
import HikingImage from '../../../assets/hobbies/hobby.png';
import CodingImage from '../../../assets/hobbies/hobby.png';
import ReadingImage from '../../../assets/hobbies/hobby.png';
import TravelImage from '../../../assets/hobbies/hobby.png';
import ChessImage from '../../../assets/hobbies/hobby.png';
import PhotographyImage from '../../../assets/hobbies/hobby.png';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionImage = motion(Image);
const MotionCircle = motion(Circle);
const MotionGrid = motion(Grid);
const MotionGridItem = motion(GridItem);

// Hobbies data
const hobbies = [
  {
    id: 1,
    name: 'Coding Side Projects',
    description: 'Building innovative applications and experimenting with new technologies during free time.',
    icon: FaCode,
    image: CodingImage,
    category: 'Tech',
    color: 'blue',
    details: [
      'Developing open-source tools for developers',
      'Experimenting with emerging technologies like AR/VR',
      'Contributing to community coding challenges',
      'Building automation tools for personal productivity'
    ]
  },
  {
    id: 2,
    name: 'Hiking & Outdoor Adventures',
    description: 'Exploring nature trails and mountains to disconnect from technology and recharge.',
    icon: FaHiking,
    image: HikingImage,
    category: 'Fitness',
    color: 'green',
    details: [
      'Completed treks in Mulanje Mountain and Zomba Plateau',
      'Weekend hiking trips to local nature reserves',
      'Practicing outdoor photography during hikes',
      'Participating in conservation efforts along trails'
    ]
  },
  {
    id: 3,
    name: 'Reading',
    description: 'Consuming books on technology, business strategy, and science fiction to expand knowledge and imagination.',
    icon: FaBook,
    image: ReadingImage,
    category: 'Learning',
    color: 'purple',
    details: [
      'Reading 20+ books annually on technology and business',
      'Member of a tech entrepreneurs book club',
      'Favorite authors include Neal Stephenson and Walter Isaacson',
      'Currently exploring topics in AI ethics and futurism'
    ]
  },
  {
    id: 4,
    name: 'Travel & Exploration',
    description: 'Visiting new places to experience different cultures and gain fresh perspectives.',
    icon: FaPlane,
    image: TravelImage,
    category: 'Lifestyle',
    color: 'orange',
    details: [
      'Explored 15+ countries across Africa and beyond',
      'Combining travel with tech conferences and events',
      'Documenting travel experiences through photography',
      'Interested in how different cultures approach technology'
    ]
  },
  {
    id: 5,
    name: 'Chess',
    description: 'Playing strategic chess games to sharpen critical thinking and problem-solving skills.',
    icon: FaChess,
    image: ChessImage,
    category: 'Games',
    color: 'red',
    details: [
      'Rated 1800+ on online chess platforms',
      'Participate in local chess tournaments',
      'Studying classic chess strategies and openings',
      'Mentoring young chess players in the community'
    ]
  },
  {
    id: 6,
    name: 'Photography',
    description: 'Capturing moments and scenes that tell stories about people, places, and technology.',
    icon: FaCamera,
    image: PhotographyImage,
    category: 'Creative',
    color: 'teal',
    details: [
      'Specializing in landscape and tech-focused photography',
      'Published photos in local technology magazines',
      'Experimenting with computational photography',
      'Documenting the growth of tech hubs across Africa'
    ]
  }
];

// Interest categories
const interestCategories = [
  { name: 'Technology', icon: FaLaptopCode, color: 'blue' },
  { name: 'Outdoor Activities', icon: MdExplore, color: 'green' },
  { name: 'Learning', icon: FaGraduationCap, color: 'purple' },
  { name: 'Creative Pursuits', icon: MdPhotoCamera, color: 'teal' },
  { name: 'Sports', icon: MdSportsBasketball, color: 'red' },
  { name: 'Entertainment', icon: FaGamepad, color: 'orange' }
];

// Hobby Card component
const HobbyCard = ({ hobby, onClick }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Glassmorphic styles
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(45, 55, 72, 0.8)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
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

  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      height="100%"
      onClick={onClick}
      cursor="pointer"
    >
      <MotionBox
        bg={cardBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="lg"
        height="100%"
        position="relative"
        variants={itemVariants}
        transition="all 0.3s"
        _hover={{
          transform: 'translateY(-5px)',
          boxShadow: 'xl'
        }}
      >
        {/* Decorative elements */}
        <Box
          position="absolute"
          top="-20px"
          right="-20px"
          width="100px"
          height="100px"
          borderRadius="full"
          bg={`${hobby.color}.400`}
          opacity="0.1"
          filter="blur(30px)"
          zIndex="0"
        />
        
        {/* Hobby image */}
        <Box
          height="160px"
          overflow="hidden"
          position="relative"
        >
          <MotionImage
            src={hobby.image}
            alt={hobby.name}
            objectFit="cover"
            width="100%"
            height="100%"
            variants={imageVariants}
          />
          
          <Box
            position="absolute"
            top="0"
            left="0"
            right="0"
            bottom="0"
            bg="linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7) 100%)"
          />
          
          <MotionBadge
            position="absolute"
            top="12px"
            right="12px"
            colorScheme={hobby.color}
            display="flex"
            alignItems="center"
            px={3}
            py={1}
            borderRadius="full"
            variants={itemVariants}
          >
            {hobby.category}
          </MotionBadge>
          
          <Circle
            position="absolute"
            bottom="-20px"
            left="20px"
            size="40px"
            bg={useColorModeValue("white", "gray.800")}
            color={useColorModeValue(`${hobby.color}.500`, `${hobby.color}.300`)}
            borderWidth="2px"
            borderColor={glassBorder}
            boxShadow="md"
            zIndex="1"
          >
            <Icon as={hobby.icon} boxSize={5} />
          </Circle>
        </Box>
        
        {/* Hobby content */}
        <Box p={5} pt={7}>
          <MotionHeading
            as="h3"
            size="md"
            color={useColorModeValue("gray.700", "white")}
            mb={2}
            variants={itemVariants}
          >
            {hobby.name}
          </MotionHeading>
          
          <MotionText
            fontSize="sm"
            color={useColorModeValue("gray.600", "gray.300")}
            mb={4}
            variants={itemVariants}
          >
            {hobby.description}
          </MotionText>
          
          <MotionFlex
            justify="flex-end"
            align="center"
            variants={itemVariants}
          >
            <Icon 
              as={MdInfoOutline} 
              color={useColorModeValue(`${hobby.color}.500`, `${hobby.color}.300`)}
              mr={1}
            />
            <Text
              fontSize="xs"
              color={useColorModeValue(`${hobby.color}.600`, `${hobby.color}.300`)}
              fontWeight="medium"
            >
              Learn more
            </Text>
          </MotionFlex>
        </Box>
      </MotionBox>
    </MotionBox>
  );
};

// Interest Category component
const InterestCategory = ({ category, isActive, onClick }) => {
  return (
    <Button
      variant={isActive ? "solid" : "outline"}
      colorScheme={category.color}
      size="sm"
      borderRadius="full"
      leftIcon={<Icon as={category.icon} />}
      onClick={onClick}
      mb={2}
      mr={2}
      opacity={isActive ? 1 : 0.8}
      _hover={{
        transform: 'translateY(-2px)',
        opacity: 1
      }}
      transition="all 0.2s"
    >
      {category.name}
    </Button>
  );
};

// Hobby Detail Modal component
const HobbyDetailModal = ({ isOpen, onClose, hobby }) => {
  if (!hobby) return null;
  
  const modalBg = useColorModeValue(
    "rgba(255, 255, 255, 0.95)", 
    "rgba(26, 32, 44, 0.95)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
      <ModalOverlay backdropFilter="blur(10px)" bg="rgba(0, 0, 0, 0.4)" />
      <ModalContent
        bg={modalBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="xl"
      >
        <Box position="relative" height="200px" overflow="hidden">
          <Image
            src={hobby.image}
            alt={hobby.name}
            objectFit="cover"
            width="100%"
            height="100%"
          />
          <Box
            position="absolute"
            top="0"
            left="0"
            right="0"
            bottom="0"
            bg="linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8) 100%)"
          />
          <Circle
            position="absolute"
            bottom="-25px"
            left="30px"
            size="50px"
            bg={useColorModeValue("white", "gray.800")}
            color={useColorModeValue(`${hobby.color}.500`, `${hobby.color}.300`)}
            borderWidth="2px"
            borderColor={glassBorder}
            boxShadow="lg"
            zIndex="1"
          >
            <Icon as={hobby.icon} boxSize={6} />
          </Circle>
          <ModalCloseButton 
            color="white" 
            bg="rgba(0,0,0,0.3)" 
            borderRadius="full"
            size="lg"
            mt={2}
            mr={2}
            _hover={{
              bg: "rgba(0,0,0,0.5)"
            }}
          />
        </Box>
        
        <ModalHeader pt={8} pb={2}>
          <HStack>
            <Heading size="lg">{hobby.name}</Heading>
            <Badge colorScheme={hobby.color} fontSize="sm" ml={2}>
              {hobby.category}
            </Badge>
          </HStack>
        </ModalHeader>
        
        <ModalBody pb={6}>
          <Text 
            fontSize="md" 
            color={useColorModeValue("gray.700", "gray.300")}
            mb={4}
          >
            {hobby.description}
          </Text>
          
          <Heading 
            size="sm" 
            mb={3}
            color={useColorModeValue("gray.700", "gray.200")}
          >
            What I enjoy about {hobby.name}:
          </Heading>
          
          <VStack align="start" spacing={2} mb={4}>
            {hobby.details.map((detail, index) => (
              <HStack key={index} align="start">
                <Circle 
                  size="20px" 
                  bg={useColorModeValue(`${hobby.color}.100`, `${hobby.color}.900`)}
                  color={useColorModeValue(`${hobby.color}.500`, `${hobby.color}.300`)}
                  mt={1}
                >
                  <Text fontSize="xs" fontWeight="bold">{index + 1}</Text>
                </Circle>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                  {detail}
                </Text>
              </HStack>
            ))}
          </VStack>
          
          <Divider mb={4} />
          
          <Text 
            fontSize="sm" 
            fontStyle="italic"
            color={useColorModeValue("gray.500", "gray.400")}
          >
            This hobby helps me maintain balance and brings fresh perspectives to my professional work.
          </Text>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

// Main InterestsAndHobbies component
const InterestsAndHobbies = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredHobbies, setFilteredHobbies] = useState(hobbies);
  const [selectedHobby, setSelectedHobby] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Filter hobbies by category
  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredHobbies(hobbies);
    } else {
      const filtered = hobbies.filter(hobby => {
        const category = interestCategories.find(cat => cat.name === activeCategory);
        return hobby.category === category?.name || 
               (category?.name === 'Technology' && hobby.category === 'Tech') ||
               (category?.name === 'Outdoor Activities' && hobby.category === 'Fitness') ||
               (category?.name === 'Creative Pursuits' && hobby.category === 'Creative');
      });
      setFilteredHobbies(filtered);
    }
  }, [activeCategory]);
  
  // Handle hobby card click
  const handleHobbyClick = (hobby) => {
    setSelectedHobby(hobby);
    onOpen();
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
    "linear(to-r, teal.400, blue.500, purple.600)", 
    "linear(to-r, teal.300, blue.400, purple.500)"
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
  
  const gridItemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.5,
        delay: i * 0.1
      }
    })
  };

  return (
    <Box w="100%" >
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
        boxShadow="lg"
        position="relative"
      >
        {/* Decorative elements */}
        <Box
          position="absolute"
          top="-80px"
          right="-80px"
          width="250px"
          height="250px"
          borderRadius="full"
          bg="teal.400"
          opacity="0.1"
          filter="blur(60px)"
          zIndex="0"
        />
        
        <Box
          position="absolute"
          bottom="-60px"
          left="-60px"
          width="200px"
          height="200px"
          borderRadius="full"
          bg="blue.500"
          opacity="0.1"
          filter="blur(50px)"
          zIndex="0"
        />
        
        {/* Header section */}
        <MotionBox 
          p={8} 
          position="relative" 
          zIndex="1"
          variants={itemVariants}
        >
          <VStack spacing={2} align="center" mb={8}>
            {/* <MotionBadge
              colorScheme="teal"
              variant="subtle"
              px={3}
              py={1}
              borderRadius="full"
              textTransform="uppercase"
              letterSpacing="wider"
              fontSize="xs"
              mb={1}
            >
              Beyond The Code
            </MotionBadge> */}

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
              Beyond The Code
            </Text>
            
            <MotionHeading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="bold"
              textAlign="center"
              bgGradient={accentGradient}
              bgClip="text"
            >
              Interests & Hobbies
            </MotionHeading>
            
            <MotionText
              fontSize="md"
              color={useColorModeValue("gray.600", "gray.300")}
              textAlign="center"
              maxW="2xl"
              mt={2}
            >
              Exploring the activities and interests that fuel my creativity, maintain balance,
              and bring fresh perspectives to my professional work.
            </MotionText>
          </VStack>
          
          {/* Category filters */}
          <MotionBox
            variants={itemVariants}
            mb={8}
          >
            <Flex 
              justify="center" 
              mb={6}
              flexWrap="wrap"
            >
              <Button
                variant={activeCategory === 'all' ? "solid" : "outline"}
                colorScheme="gray"
                size="sm"
                borderRadius="full"
                onClick={() => setActiveCategory('all')}
                mb={2}
                mr={2}
                opacity={activeCategory === 'all' ? 1 : 0.8}
                _hover={{
                  transform: 'translateY(-2px)',
                  opacity: 1
                }}
                transition="all 0.2s"
              >
                All Interests
              </Button>
              
              {interestCategories.map((category, index) => (
                <InterestCategory
                  key={index}
                  category={category}
                  isActive={activeCategory === category.name}
                  onClick={() => setActiveCategory(category.name)}
                />
              ))}
            </Flex>
            
            {/* Hobbies grid */}
            <MotionGrid
              templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
              gap={6}
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {filteredHobbies.map((hobby, index) => (
                <MotionGridItem
                  key={hobby.id}
                  custom={index}
                  variants={gridItemVariants}
                >
                  <HobbyCard 
                    hobby={hobby} 
                    onClick={() => handleHobbyClick(hobby)}
                  />
                </MotionGridItem>
              ))}
            </MotionGrid>
            
            {filteredHobbies.length === 0 && (
              <MotionBox
                variants={itemVariants}
                textAlign="center"
                py={10}
              >
                <Text color={useColorModeValue("gray.600", "gray.400")}>
                  No hobbies found in this category. Try another filter.
                </Text>
              </MotionBox>
            )}
          </MotionBox>
          
          {/* Interests philosophy */}
          <MotionBox
            variants={itemVariants}
            mt={10}
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            borderRadius="lg"
            p={6}
            borderWidth="1px"
            borderColor={glassBorder}
            position="relative"
            overflow="hidden"
          >
            {/* Decorative element */}
            <Box
              position="absolute"
              top="-20px"
              right="-20px"
              width="120px"
              height="120px"
              borderRadius="full"
              bg="purple.400"
              opacity="0.1"
              filter="blur(30px)"
              zIndex="0"
            />
            
            <Heading 
              size="md" 
              color={useColorModeValue("gray.700", "gray.200")}
              mb={4}
              position="relative"
              zIndex="1"
            >
              How My Interests Shape My Work
            </Heading>
            
            <SimpleGrid 
              columns={{ base: 1, md: 2 }} 
              spacing={6}
              position="relative"
              zIndex="1"
            >
              <VStack align="start" spacing={3}>
                <HStack>
                  <Circle
                    size="36px"
                    bg={useColorModeValue("blue.50", "blue.900")}
                    color={useColorModeValue("blue.500", "blue.300")}
                  >
                    <Icon as={FaLaptopCode} boxSize={4} />
                  </Circle>
                  <Text
                    fontWeight="medium"
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Technical Creativity
                  </Text>
                </HStack>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")} pl={10}>
                  My creative hobbies like photography enhance my ability to design intuitive user interfaces
                  and think outside the box when solving technical challenges.
                </Text>
              </VStack>
              
              <VStack align="start" spacing={3}>
                <HStack>
                  <Circle
                    size="36px"
                    bg={useColorModeValue("green.50", "green.900")}
                    color={useColorModeValue("green.500", "green.300")}
                  >
                    <Icon as={FaHiking} boxSize={4} />
                  </Circle>
                  <Text
                    fontWeight="medium"
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Mental Refreshment
                  </Text>
                </HStack>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")} pl={10}>
                  Outdoor activities like hiking provide mental clarity and help me approach complex
                  programming problems with a refreshed perspective.
                </Text>
              </VStack>
              
              <VStack align="start" spacing={3}>
                <HStack>
                  <Circle
                    size="36px"
                    bg={useColorModeValue("purple.50", "purple.900")}
                    color={useColorModeValue("purple.500", "purple.300")}
                  >
                    <Icon as={FaBook} boxSize={4} />
                  </Circle>
                  <Text
                    fontWeight="medium"
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Continuous Learning
                  </Text>
                </HStack>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")} pl={10}>
                  My reading habit fuels my passion for learning and helps me stay current with emerging
                  technologies and business strategies.
                </Text>
              </VStack>
              
              <VStack align="start" spacing={3}>
                <HStack>
                  <Circle
                    size="36px"
                    bg={useColorModeValue("orange.50", "orange.900")}
                    color={useColorModeValue("orange.500", "orange.300")}
                  >
                    <Icon as={FaChess} boxSize={4} />
                  </Circle>
                  <Text
                    fontWeight="medium"
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Strategic Thinking
                  </Text>
                </HStack>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")} pl={10}>
                  Chess sharpens my analytical skills and ability to think several steps ahead—crucial
                  for both software architecture and business planning.
                </Text>
              </VStack>
            </SimpleGrid>
          </MotionBox>
          
          {/* Personal philosophy */}
          <MotionBox
            variants={itemVariants}
            textAlign="center"
            mt={8}
            mb={2}
          >
            <Divider mb={6} />
            <Text
              fontSize={{ base: "sm", md: "md" }}
              fontStyle="italic"
              color={useColorModeValue("gray.600", "gray.300")}
              maxW="2xl"
              mx="auto"
            >
              "I believe that a well-rounded life outside of work fuels innovation and creativity in my               professional endeavors. The diverse perspectives gained from my various interests
              consistently inform my approach to problem-solving and innovation."
            </Text>
            <Text
              fontSize="sm"
              fontWeight="bold"
              color={useColorModeValue("teal.600", "teal.300")}
              mt={3}
              letterSpacing="wider"
              textTransform="uppercase"
            >
              #BalancedLifeBetterCode
            </Text>
          </MotionBox>
        </MotionBox>
      </MotionBox>
      
      {/* Hobby detail modal */}
      <HobbyDetailModal 
        isOpen={isOpen} 
        onClose={onClose} 
        hobby={selectedHobby} 
      />
    </Box>
  );
};

export default InterestsAndHobbies;


