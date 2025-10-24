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
  LinkBox,
  LinkOverlay
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaTrophy, 
  FaMedal, 
  FaCertificate, 
  FaStar, 
  FaAward, 
  FaExternalLinkAlt, 
  FaQuoteLeft, 
  FaQuoteRight 
} from 'react-icons/fa';
import { 
  MdEmojiEvents, 
  MdOutlineWorkspacePremium, 
  MdStars, 
  MdVerified, 
  MdOutlinePublic,
  MdArrowForward
} from 'react-icons/md';

// Import award images
import HackathonAwardImage from '../../../assets/awards/Certificate of Achievement.jpg';
import InnovationAwardImage from '../../../assets/awards/Certificate of Achievement.jpg';
import LeadershipAwardImage from '../../../assets/awards/Certificate of Achievement.jpg';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionImage = motion(Image);
const MotionCircle = motion(Circle);

// Award data
const awards = [
  {
    id: 1,
    title: 'Tech Innovation Award',
    organization: 'Malawi ICT Association',
    year: '2022',
    description: 'Recognized for developing an innovative solution that addresses critical challenges in the local healthcare sector through technology.',
    image: InnovationAwardImage,
    category: 'Innovation',
    icon: MdOutlineWorkspacePremium,
    color: 'blue',
    link: '#'
  },
  {
    id: 2,
    title: 'Hackathon Champion',
    organization: 'Google Developer Groups',
    year: '2021',
    description: 'First place winner at the national hackathon for creating a sustainable solution to improve agricultural productivity using IoT and AI.',
    image: HackathonAwardImage,
    category: 'Competition',
    icon: FaTrophy,
    color: 'yellow',
    link: '#'
  },
  {
    id: 3,
    title: 'Young Entrepreneur of the Year',
    organization: 'Malawi Business Association',
    year: '2020',
    description: 'Awarded for exceptional business leadership and creating technology solutions that have made a significant impact on local businesses.',
    image: LeadershipAwardImage,
    category: 'Leadership',
    icon: MdEmojiEvents,
    color: 'green',
    link: '#'
  }
];

// Recognition data
const recognitions = [
  {
    title: 'Featured in Tech Africa Magazine',
    year: '2022',
    description: 'Profiled as one of the "Top 30 Tech Innovators Transforming Africa"',
    icon: MdOutlinePublic,
    color: 'purple'
  },
  {
    title: 'Speaker at DevCon Africa',
    year: '2021',
    description: 'Invited to speak on "Building Scalable Web Applications for Emerging Markets"',
    icon: FaStar,
    color: 'orange'
  },
  {
    title: 'Open Source Contributor Recognition',
    year: '2020',
    description: 'Recognized for significant contributions to open source projects in the React ecosystem',
    icon: FaCertificate,
    color: 'teal'
  }
];

// Testimonial data
const testimonials = [
  {
    quote: "Adrian's technical expertise and innovative approach to problem-solving have been instrumental in the success of our projects.",
    author: "Sarah Johnson",
    position: "CTO, TechVentures",
    color: "blue"
  },
  {
    quote: "Working with Adrian was a game-changer for our startup. His ability to translate complex business needs into elegant technical solutions is remarkable.",
    author: "Michael Chen",
    position: "Founder, InnovateMW",
    color: "purple"
  }
];

// Featured Award component
const FeaturedAward = ({ award, index }) => {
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
      as={LinkBox}
      height="100%"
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
          bg={`${award.color}.400`}
          opacity="0.1"
          filter="blur(30px)"
          zIndex="0"
        />
        
        {/* Award image */}
        <Box
          height="180px"
          overflow="hidden"
          position="relative"
        >
          <MotionImage
            src={award.image}
            alt={award.title}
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
            bg="linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8) 100%)"
          />
          
          <MotionBadge
            position="absolute"
            top="12px"
            right="12px"
            colorScheme={award.color}
            display="flex"
            alignItems="center"
            px={3}
            py={1}
            borderRadius="full"
            variants={itemVariants}
          >
            <Icon as={award.icon} mr={1} />
            {award.category}
          </MotionBadge>
          
          <MotionBadge
            position="absolute"
            bottom="12px"
            left="12px"
            bg="rgba(0,0,0,0.6)"
            color="white"
            px={3}
            py={1}
            borderRadius="full"
            variants={itemVariants}
          >
            {award.year}
          </MotionBadge>
        </Box>
        
        {/* Award content */}
        <Box p={5}>
          <MotionHeading
            as="h3"
            size="md"
            color={useColorModeValue("gray.700", "white")}
            mb={2}
            variants={itemVariants}
          >
            <LinkOverlay 
              // as={RouterLink} 
              // to={award.link}
            >
              {award.title}
            </LinkOverlay>
          </MotionHeading>
          
          <MotionFlex
            align="center"
            mb={3}
            variants={itemVariants}
          >
            <Icon 
              as={MdVerified} 
              color={useColorModeValue(`${award.color}.500`, `${award.color}.300`)}
              mr={2}
              boxSize={4}
            />
            <Text 
              fontSize="sm"
              fontWeight="medium"
              color={useColorModeValue("gray.600", "gray.300")}
            >
              {award.organization}
            </Text>
          </MotionFlex>
          
          <MotionText
            fontSize="sm"
            color={useColorModeValue("gray.600", "gray.300")}
            mb={4}
            variants={itemVariants}
          >
            {award.description}
          </MotionText>
          
          <MotionFlex
            justify="flex-end"
            variants={itemVariants}
          >
            <Button
              // as={RouterLink}
              // to={award.link}
              variant="ghost"
              size="sm"
              colorScheme={award.color}
              rightIcon={<FaExternalLinkAlt />}
              _hover={{
                transform: 'translateX(2px)'
              }}
            >
              View Certificate
            </Button>
          </MotionFlex>
        </Box>
      </MotionBox>
    </MotionBox>
  );
};

// Recognition Item component
const RecognitionItem = ({ recognition, index }) => {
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
  
  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: index * 0.1 }
    }
  };
  
  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={itemVariants}
      bg={useColorModeValue(`${recognition.color}.50`, `${recognition.color}.900`)}
      borderRadius="lg"
      borderWidth="1px"
      borderColor={useColorModeValue(`${recognition.color}.100`, `${recognition.color}.700`)}
      p={4}
      boxShadow="sm"
      transition="all 0.3s"
      _hover={{ transform: 'translateY(-2px)', boxShadow: 'md' }}
    >
      <Flex align="center">
        <Circle
          size="40px"
          bg={useColorModeValue("white", "gray.800")}
          color={useColorModeValue(`${recognition.color}.500`, `${recognition.color}.300`)}
          mr={3}
          boxShadow="sm"
        >
          <Icon as={recognition.icon} boxSize={5} />
        </Circle>
        
        <VStack align="start" spacing={0}>
          <HStack>
            <Text
              fontWeight="medium"
              fontSize="sm"
              color={useColorModeValue("gray.700", "white")}
            >
              {recognition.title}
            </Text>
            <Badge colorScheme={recognition.color}>{recognition.year}</Badge>
          </HStack>
          
          <Text
            fontSize="xs"
            color={useColorModeValue("gray.600", "gray.300")}
          >
            {recognition.description}
          </Text>
        </VStack>
      </Flex>
    </MotionBox>
  );
};

// Testimonial component
const TestimonialCard = ({ testimonial, index }) => {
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
    "rgba(255, 255, 255, 0.7)", 
    "rgba(45, 55, 72, 0.7)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  
  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: index * 0.2 }
    }
  };
  
  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={itemVariants}
      bg={cardBg}
      backdropFilter="blur(10px)"
      borderRadius="lg"
      borderWidth="1px"
      borderColor={glassBorder}
      p={6}
      boxShadow="md"
      position="relative"
    >
      <Icon 
        as={FaQuoteLeft} 
        color={useColorModeValue(`${testimonial.color}.200`, `${testimonial.color}.700`)}
        boxSize={8}
        position="absolute"
        top={3}
        left={3}
        opacity={0.6}
      />
      
      <Text
        fontSize="md"
        fontStyle="italic"
        color={useColorModeValue("gray.600", "gray.300")}
        mb={4}
        mt={6}
        px={4}
        >
        {testimonial.quote}
      </Text>
      
      <Icon 
        as={FaQuoteRight} 
        color={useColorModeValue(`${testimonial.color}.200`, `${testimonial.color}.700`)}
        boxSize={6}
        position="absolute"
        bottom={12}
        right={4}
        opacity={0.6}
      />
      
      <Divider mb={4} />
      
      <Flex justify="flex-end" align="center">
        <VStack align="flex-end" spacing={0}>
          <Text
            fontWeight="bold"
            fontSize="sm"
            color={useColorModeValue("gray.700", "white")}
          >
            {testimonial.author}
          </Text>
          <Text
            fontSize="xs"
            color={useColorModeValue("gray.500", "gray.400")}
          >
            {testimonial.position}
          </Text>
        </VStack>
      </Flex>
    </MotionBox>
  );
};

// Main AwardsAndAchievements component
const AwardsAndAchievements = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const [activeTab, setActiveTab] = useState('awards');
  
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
  const tabBg = useColorModeValue(
    "rgba(247, 250, 252, 0.8)", 
    "rgba(26, 32, 44, 0.6)"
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
          bg="yellow.400"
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
          bg="green.500"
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
              colorScheme="yellow"
              variant="subtle"
              px={3}
              py={1}
              borderRadius="full"
              textTransform="uppercase"
              letterSpacing="wider"
              fontSize="xs"
              mb={1}
            >
              Recognition & Honors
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
              Recognition & Honors
            </Text>
            
            <MotionHeading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="bold"
              textAlign="center"
              bgGradient={accentGradient}
              bgClip="text"
            >
              Awards & Achievements
            </MotionHeading>
            
            <MotionText
              fontSize="md"
              color={useColorModeValue("gray.600", "gray.300")}
              textAlign="center"
              maxW="2xl"
              mt={2}
            >
              Recognitions that highlight my contributions to technology, innovation, and entrepreneurship
              throughout my professional journey.
            </MotionText>
          </VStack>
          
          {/* Tab navigation */}
          <MotionBox
            variants={itemVariants}
            mb={8}
          >
            <Flex 
              justify="center" 
              mb={6}
            >
              <HStack
                spacing={4}
                bg={tabBg}
                borderRadius="full"
                p={2}
                boxShadow="sm"
                borderWidth="1px"
                borderColor={glassBorder}
              >
                <Button
                  variant={activeTab === 'awards' ? 'solid' : 'ghost'}
                  colorScheme={activeTab === 'awards' ? 'yellow' : 'gray'}
                  size="sm"
                  borderRadius="full"
                  leftIcon={<Icon as={FaTrophy} />}
                  onClick={() => setActiveTab('awards')}
                >
                  Awards
                </Button>
                
                <Button
                  variant={activeTab === 'recognitions' ? 'solid' : 'ghost'}
                  colorScheme={activeTab === 'recognitions' ? 'purple' : 'gray'}
                  size="sm"
                  borderRadius="full"
                  leftIcon={<Icon as={FaMedal} />}
                  onClick={() => setActiveTab('recognitions')}
                >
                  Recognitions
                </Button>
                
                <Button
                  variant={activeTab === 'testimonials' ? 'solid' : 'ghost'}
                  colorScheme={activeTab === 'testimonials' ? 'blue' : 'gray'}
                  size="sm"
                  borderRadius="full"
                  leftIcon={<Icon as={FaQuoteLeft} />}
                  onClick={() => setActiveTab('testimonials')}
                >
                  Testimonials
                </Button>
              </HStack>
            </Flex>
            
            {/* Awards tab content */}
            {activeTab === 'awards' && (
              <MotionBox
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Flex 
                  align="center" 
                  mb={6}
                >
                  <Icon 
                    as={FaTrophy} 
                    color={useColorModeValue("yellow.500", "yellow.300")} 
                    boxSize={5}
                    mr={2}
                  />
                  <Heading 
                    size="md" 
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Notable Awards
                  </Heading>
                </Flex>
                
                <SimpleGrid 
                  columns={{ base: 1, md: 3 }} 
                  spacing={6}
                  position="relative"
                  zIndex="1"
                >
                  {awards.map((award, index) => (
                    <FeaturedAward 
                      key={award.id}
                      award={award}
                      index={index}
                    />
                  ))}
                </SimpleGrid>
              </MotionBox>
            )}
            
            {/* Recognitions tab content */}
            {activeTab === 'recognitions' && (
              <MotionBox
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Flex 
                  align="center" 
                  mb={6}
                >
                  <Icon 
                    as={FaMedal} 
                    color={useColorModeValue("purple.500", "purple.300")} 
                    boxSize={5}
                    mr={2}
                  />
                  <Heading 
                    size="md" 
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Industry Recognitions
                  </Heading>
                </Flex>
                
                <VStack 
                  spacing={4}
                  align="stretch"
                  maxW="3xl"
                  mx="auto"
                >
                  {recognitions.map((recognition, index) => (
                    <RecognitionItem 
                      key={index}
                      recognition={recognition}
                      index={index}
                    />
                  ))}
                </VStack>
              </MotionBox>
            )}
            
            {/* Testimonials tab content */}
            {activeTab === 'testimonials' && (
              <MotionBox
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Flex 
                  align="center" 
                  mb={6}
                >
                  <Icon 
                    as={FaQuoteLeft} 
                    color={useColorModeValue("blue.500", "blue.300")} 
                    boxSize={5}
                    mr={2}
                  />
                  <Heading 
                    size="md" 
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Client Testimonials
                  </Heading>
                </Flex>
                
                <SimpleGrid 
                  columns={{ base: 1, md: 2 }} 
                  spacing={6}
                  maxW="4xl"
                  mx="auto"
                >
                  {testimonials.map((testimonial, index) => (
                    <TestimonialCard 
                      key={index}
                      testimonial={testimonial}
                      index={index}
                    />
                  ))}
                </SimpleGrid>
              </MotionBox>
            )}
          </MotionBox>
          
          {/* Achievement statistics */}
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
              bg="orange.400"
              opacity="0.1"
              filter="blur(30px)"
              zIndex="0"
            />
            
            <Heading 
              size="md" 
              color={useColorModeValue("gray.700", "gray.200")}
              mb={6}
              position="relative"
              zIndex="1"
            >
              Achievement Highlights
            </Heading>
            
            <SimpleGrid 
              columns={{ base: 2, md: 4 }} 
              spacing={6}
              position="relative"
              zIndex="1"
            >
              <VStack>
                <MotionCircle
                  size="80px"
                  bg={useColorModeValue("yellow.50", "yellow.900")}
                  color={useColorModeValue("yellow.500", "yellow.300")}
                  borderWidth="2px"
                  borderColor={useColorModeValue("yellow.100", "yellow.700")}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 10,
                    delay: 0.2
                  }}
                >
                  <Icon as={FaTrophy} boxSize={8} />
                </MotionCircle>
                <Heading size="lg" color={useColorModeValue("gray.700", "gray.200")}>
                  12+
                </Heading>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")} textAlign="center">
                  Awards & Honors
                </Text>
              </VStack>
              
              <VStack>
                <MotionCircle
                  size="80px"
                  bg={useColorModeValue("green.50", "green.900")}
                  color={useColorModeValue("green.500", "green.300")}
                  borderWidth="2px"
                  borderColor={useColorModeValue("green.100", "green.700")}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 10,
                    delay: 0.3
                  }}
                >
                  <Icon as={MdOutlinePublic} boxSize={8} />
                </MotionCircle>
                <Heading size="lg" color={useColorModeValue("gray.700", "gray.200")}>
                  8
                </Heading>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")} textAlign="center">
                  Featured Publications
                </Text>
              </VStack>
              
              <VStack>
                <MotionCircle
                  size="80px"
                  bg={useColorModeValue("blue.50", "blue.900")}
                  color={useColorModeValue("blue.500", "blue.300")}
                  borderWidth="2px"
                  borderColor={useColorModeValue("blue.100", "blue.700")}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 10,
                    delay: 0.4
                  }}
                >
                  <Icon as={FaAward} boxSize={8} />
                </MotionCircle>
                <Heading size="lg" color={useColorModeValue("gray.700", "gray.200")}>
                  5
                </Heading>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")} textAlign="center">
                  Industry Recognitions
                </Text>
              </VStack>
              
              <VStack>
                <MotionCircle
                  size="80px"
                  bg={useColorModeValue("purple.50", "purple.900")}
                  color={useColorModeValue("purple.500", "purple.300")}
                  borderWidth="2px"
                  borderColor={useColorModeValue("purple.100", "purple.700")}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 10,
                    delay: 0.5
                  }}
                >
                  <Icon as={MdStars} boxSize={8} />
                </MotionCircle>
                <Heading size="lg" color={useColorModeValue("gray.700", "gray.200")}>
                  15+
                </Heading>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")} textAlign="center">
                  Speaking Engagements
                </Text>
              </VStack>
            </SimpleGrid>
          </MotionBox>
          
          {/* Call to action */}
          <MotionBox
            variants={itemVariants}
            mt={8}
            textAlign="center"
          >
            <Button
              as={RouterLink}
              to="/contact"
              colorScheme="yellow"
              size="md"
              rightIcon={<MdArrowForward />}
              bgGradient="linear(to-r, yellow.400, orange.500)"
              _hover={{
                bgGradient: "linear(to-r, yellow.500, orange.600)",
                transform: 'translateY(-2px)',
                boxShadow: 'lg'
              }}
            >
              Discuss Collaboration Opportunities
            </Button>
          </MotionBox>
          
          {/* Achievement philosophy */}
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
              "These recognitions reflect not just personal achievements, but the collaborative 
              spirit and innovative thinking that drives meaningful impact in the technology space."
            </Text>
            <Text
              fontSize="sm"
              fontWeight="bold"
              color={useColorModeValue("yellow.600", "yellow.300")}
              mt={3}
              letterSpacing="wider"
              textTransform="uppercase"
            >
              #InnovationThroughCollaboration
            </Text>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default AwardsAndAchievements;