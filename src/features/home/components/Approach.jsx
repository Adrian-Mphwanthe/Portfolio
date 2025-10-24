import { useState, useEffect, useRef } from 'react';
import {
  Box,
  SimpleGrid,
  Text,
  VStack,
  HStack,
  Flex,
  Icon,
  useColorModeValue,
  Heading,
  Badge,
  Button,
  List,
  ListItem,
  ListIcon,
  useBreakpointValue,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  IconButton,
  Divider,
  Circle
} from '@chakra-ui/react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaLightbulb, 
  FaCode, 
  FaRocket, 
  FaChartLine,
  FaCheckCircle,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import { 
  MdOutlineDesignServices, 
  MdDeveloperMode, 
  MdSpeed, 
  MdSecurity,
  MdArrowOutward,
  MdAnalytics,
  MdOutlineIntegrationInstructions
} from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionSimpleGrid = motion(SimpleGrid);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

      
// Approach data
const approachSteps = [
  {
    id: 1,
    title: "Discovery & Strategy",
    description: "I begin by understanding your business goals, target audience, and project requirements. This phase involves in-depth research and strategic planning to establish a solid foundation.",
    icon: FaLightbulb,
    color: "yellow",
    details: [
      "Stakeholder interviews and requirement gathering",
      "Market and competitor analysis",
      "Technical feasibility assessment",
      "Strategic roadmap development"
    ]
  },
  {
    id: 2,
    title: "Design & Architecture",
    description: "With a clear strategy in place, I design intuitive user experiences and robust technical architectures that align with your business objectives and user needs.",
    icon: MdOutlineDesignServices,
    color: "purple",
    details: [
      "User experience (UX) design",
      "Technical architecture planning",
      "Database schema design",
      "API specification and documentation"
    ]
  },
  {
    id: 3,
    title: "Development & Implementation",
    description: "Using modern technologies and best practices, I build scalable, maintainable solutions. My development process emphasizes clean code, security, and performance.",
    icon: FaCode,
    color: "blue",
    details: [
      "Agile development methodology",
      "Test-driven development (TDD)",
      "Continuous integration and deployment",
      "Code reviews and quality assurance"
    ]
  },
  {
    id: 4,
    title: "Testing & Optimization",
    description: "Rigorous testing ensures your solution works flawlessly across all devices and use cases. I optimize for performance, security, and accessibility.",
    icon: MdSpeed,
    color: "green",
    details: [
      "Comprehensive functional testing",
      "Performance optimization",
      "Security vulnerability assessment",
      "Accessibility compliance"
    ]
  },
  {
    id: 5,
    title: "Deployment & Integration",
    description: "I handle the deployment process with minimal disruption, ensuring smooth integration with existing systems and thorough documentation.",
    icon: MdOutlineIntegrationInstructions,
    color: "cyan",
    details: [
      "Automated deployment pipelines",
      "System integration",
      "Knowledge transfer and documentation",
      "Monitoring setup"
    ]
  },
  {
    id: 6,
    title: "Growth & Optimization",
    description: "Post-launch, I help you analyze performance data, gather user feedback, and implement continuous improvements to drive business growth.",
    icon: FaChartLine,
    color: "orange",
    details: [
      "Analytics implementation and reporting",
      "User feedback collection and analysis",
      "Conversion rate optimization",
      "Feature enhancement planning"
    ]
  }
];

// Core principles data
const corePrinciples = [
  {
    title: "User-Centered Design",
    icon: MdOutlineDesignServices,
    description: "Putting users at the heart of every solution to create intuitive, engaging experiences."
  },
  {
    title: "Technical Excellence",
    icon: MdDeveloperMode,
    description: "Maintaining high standards of code quality, architecture, and technical implementation."
  },
  {
    title: "Performance Optimization",
    icon: MdSpeed,
    description: "Ensuring solutions are fast, responsive, and efficient across all devices and platforms."
  },
  {
    title: "Security First",
    icon: MdSecurity,
    description: "Implementing robust security practices to protect data and maintain user trust."
  },
  {
    title: "Data-Driven Decisions",
    icon: MdAnalytics,
    description: "Using analytics and metrics to guide strategic decisions and continuous improvement."
  },
  {
    title: "Scalable Solutions",
    icon: FaRocket,
    description: "Building with growth in mind, ensuring solutions can scale with your business needs."
  }
];

// Modal component for step details
const StepDetailModal = ({ isOpen, onClose, step }) => {
  if (!step) return null;
  
  const iconBg = useColorModeValue(
    `${step.color}.100`,
    `${step.color}.900`
  );
  const iconColor = useColorModeValue(
    `${step.color}.600`,
    `${step.color}.300`
  );
  
  const modalBg = useColorModeValue(
    "rgba(255, 255, 255, 0.95)", 
    "rgba(26, 32, 44, 0.95)"
  );
  
  const borderColor = useColorModeValue(
    `${step.color}.200`,
    `${step.color}.800`
  );
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" motionPreset="slideInBottom">
      <ModalOverlay backdropFilter="blur(10px)" bg="rgba(0, 0, 0, 0.3)" />
      <ModalContent
        bg={modalBg}
        backdropFilter="blur(20px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={borderColor}
        boxShadow="xl"
        overflow="hidden"
        mx={4}
      >
        <Box position="absolute" top="-50px" right="-50px" w="200px" h="200px" borderRadius="full" bg={`${step.color}.400`} opacity="0.1" filter="blur(40px)" />
        
        <ModalHeader pt={6} pb={2}>
          <HStack spacing={4}>
            <Flex 
              w={12} 
              h={12} 
              align="center" 
              justify="center" 
              borderRadius="full" 
              bg={iconBg}
              color={iconColor}
              boxShadow="md"
            >
              <Icon as={step.icon} boxSize={6} />
            </Flex>
            <VStack align="start" spacing={0}>
              <Badge colorScheme={step.color} px={2} borderRadius="full">
                Step {step.id}
              </Badge>
              <Heading size="md" color={useColorModeValue(`${step.color}.700`, `${step.color}.300`)}>
                {step.title}
              </Heading>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton size="lg" color={useColorModeValue(`${step.color}.500`, `${step.color}.300`)} />
        
        <ModalBody pb={6}>
          <Text mb={4} fontSize="md" color={useColorModeValue('gray.700', 'gray.300')}>
            {step.description}
          </Text>
          
          <Divider mb={4} borderColor={useColorModeValue(`${step.color}.100`, `${step.color}.800`)} />
          
          <Heading size="sm" mb={3} color={useColorModeValue('gray.700', 'gray.200')}>
            Key Activities:
          </Heading>
          
          <List spacing={3}>
            {step.details.map((detail, idx) => (
              <ListItem key={idx} display="flex" alignItems="center">
                <ListIcon as={FaCheckCircle} color={iconColor} />
                <Text fontSize="md" color={useColorModeValue('gray.700', 'gray.300')}>
                  {detail}
                </Text>
              </ListItem>
            ))}
          </List>
        </ModalBody>
        
        <ModalFooter borderTopWidth="1px" borderColor={useColorModeValue(`${step.color}.100`, `${step.color}.800`)}>
          <Button 
            colorScheme={step.color} 
            onClick={onClose}
            borderRadius="full"
            px={6}
          >
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

// Carousel step card component with glassmorphic design
const CarouselStepCard = ({ step, isActive, onClick }) => {
  // Glassmorphic styles
  const glassBg = useColorModeValue(
    isActive ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.7)", 
    isActive ? "rgba(26, 32, 44, 0.9)" : "rgba(26, 32, 44, 0.7)"
  );
  const glassBorder = useColorModeValue(
    isActive ? `${step.color}.200` : "rgba(255, 255, 255, 0.5)", 
    isActive ? `${step.color}.700` : "rgba(255, 255, 255, 0.1)"
  );
  const iconBg = useColorModeValue(
    `${step.color}.100`,
    `${step.color}.900`
  );
  const iconColor = useColorModeValue(
    `${step.color}.600`,
    `${step.color}.300`
  );
  
  return (
    <MotionBox
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderRadius="xl"
      borderWidth="2px"
      borderColor={glassBorder}
      p={6}
      boxShadow={isActive ? "lg" : "md"}
      cursor="pointer"
      onClick={onClick}
      position="relative"
      overflow="hidden"
      height="100%"
      minH="280px"
      transition="all 0.3s ease"
      transform={isActive ? "scale(1.05)" : "scale(1)"}
      zIndex={isActive ? 2 : 1}
      _hover={{
        borderColor: useColorModeValue(`${step.color}.300`, `${step.color}.600`),
        transform: 'scale(1.05)',
        boxShadow: 'xl'
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
    >
      {/* Background glow effect */}
      <Box
        position="absolute"
        top="-20px"
        right="-20px"
        width="150px"
        height="150px"
        borderRadius="full"
        bg={`${step.color}.400`}
        opacity="0.15"
        filter="blur(40px)"
        zIndex="0"
      />
      
      {/* Step number indicator */}
      <Badge
        position="absolute"
        top={4}
        right={4}
        borderRadius="full"
        px={3}
        py={1}
        colorScheme={step.color}
        fontSize="sm"
        fontWeight="bold"
      >
        Step {step.id}
      </Badge>
      
      {/* Icon */}
      <Flex 
        w={16} 
        h={16} 
        align="center" 
        justify="center" 
        borderRadius="full" 
        bg={iconBg}
        color={iconColor}
        mb={4}
        boxShadow="md"
      >
        <Icon as={step.icon} boxSize={8} />
      </Flex>
      
      {/* Content */}
      <VStack align="start" spacing={3} h="calc(100% - 80px)" justify="space-between">
        <Box>
          <Heading 
            as="h3" 
            fontSize="xl" 
            fontWeight="bold"
            color={useColorModeValue(`${step.color}.700`, `${step.color}.300`)}
            mb={2}
          >
            {step.title}
          </Heading>
          
          <Text 
            color={useColorModeValue('gray.600', 'gray.300')}
            fontSize="md"
            noOfLines={3}
          >
            {step.description}
          </Text>
        </Box>
        
        <Button
          size="sm"
          variant="outline"
          colorScheme={step.color}
          borderRadius="full"
          rightIcon={<FaArrowRight />}
          alignSelf="flex-end"
          mt="auto"
        >
          Learn More
        </Button>
      </VStack>
    </MotionBox>
  );
};

// Core principle card with glassmorphic design
const PrincipleCard = ({ principle, index }) => {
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
  
  return (
    <MotionBox
      ref={ref}
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderRadius="lg"
      borderWidth="1px"
      borderColor={glassBorder}
      p={4}
      boxShadow="md"
      height="100%"
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: inView ? 1 : 0, 
        y: inView ? 0 : 20,
        transition: { 
          duration: 0.5,
          delay: index * 0.1
        }
      }}
      whileHover={{ y: -5, boxShadow: "lg" }}
    >
      <HStack spacing={4} align="start">
        <Circle 
          size={10} 
          bg={useColorModeValue("blue.100", "blue.900")}
          color={useColorModeValue("blue.600", "blue.300")}
        >
          <Icon as={principle.icon} boxSize={5} />
        </Circle>
        
        <VStack align="start" spacing={1}>
          <Text 
            fontWeight="bold" 
            fontSize="md"
            color={useColorModeValue('gray.700', 'gray.100')}
          >
            {principle.title}
          </Text>
          
          <Text 
            fontSize="sm" 
            color={useColorModeValue('gray.600', 'gray.300')}
          >
            {principle.description}
          </Text>
        </VStack>
      </HStack>
    </MotionBox>
  );
};

// Main Approach component with horizontal carousel
const Approach = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedStep, setSelectedStep] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const carouselRef = useRef(null);
  
  // Animate when in view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Auto-rotate active step
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    
    return () => clearInterval(interval);
  }, [activeStep]);
  
  // Handle carousel navigation
  const handlePrev = () => {
    setActiveStep((prev) => (prev === 0 ? approachSteps.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setActiveStep((prev) => (prev === approachSteps.length - 1 ? 0 : prev + 1));
  };
  
  const handleCardClick = (index) => {
    setSelectedStep(approachSteps[index]);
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
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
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
  
  // Responsive layout
  const isMobile = useBreakpointValue({ base: true, md: false });
  const visibleCards = useBreakpointValue({ base: 1, sm: 1, md: 3, lg: 3, xl: 3 });
  const principlesColumns = useBreakpointValue({ base: 1, md: 2 });
  
  // Calculate which cards to show in the carousel
  const getVisibleCards = () => {
    const cards = [];
    const totalCards = approachSteps.length;
    
    for (let i = 0; i < visibleCards; i++) {
      const index = (activeStep + i) % totalCards;
      cards.push({
        step: approachSteps[index],
        index,
        isActive: i === Math.floor(visibleCards / 2)
      });
    }
    
    return cards;
  };
  
  return (
    <Box w="100%">
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        position="relative"
        overflow="hidden"
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
      >
        {/* Decorative background elements */}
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
        <MotionBox
          variants={itemVariants}
          p={8}
          textAlign="center"

        >
          <Text 
            lineHeight="1.25rem"
            color={useColorModeValue('gray.500', 'gray.300')} 
            fontWeight="600"
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="wider"
            mb={2}
          >
            Methodology
          </Text>
          
          <MotionHeading
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            bgGradient={accentGradient}
            bgClip="text"
            mb={3}
          >
            My Approach to Projects
          </MotionHeading>
          
          <MotionText
            fontSize="md"
            color={useColorModeValue("gray.600", "gray.400")}
            maxW="2xl"
            mx="auto"
          >
            A systematic methodology that combines technical expertise with business strategy to deliver exceptional results.
          </MotionText>
        </MotionBox>
        
        {/* Carousel section */}
        <MotionBox
          variants={itemVariants}
          position="relative"
          mb={12}
        >
          <Flex
            ref={carouselRef}
            position="relative"
            justify="center"
            align="center"
            w="full"
            h={{ base: "350px", md: "320px" }}
            overflow="hidden"
          >
            <AnimatePresence initial={false}>
              {getVisibleCards().map(({ step, index, isActive }) => (
                <MotionBox
                  key={`card-${step.id}`}
                  position="absolute"
                  width={{ base: "85%", sm: "80%", md: "30%" }}
                  left={isActive ? "50%" : index < activeStep ? "15%" : "85%"}
                  opacity={isActive ? 1 : 0.7}
                  zIndex={isActive ? 2 : 1}
                  style={{
                    x: isActive ? "-50%" : "0%",
                    transition: "all 0.5s ease-in-out"
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: isActive ? 1 : 0.7, 
                    scale: isActive ? 1 : 0.85,
                    transition: { duration: 0.5 }
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <CarouselStepCard
                    step={step}
                    isActive={isActive}
                    onClick={() => handleCardClick(index)}
                  />
                </MotionBox>
              ))}
            </AnimatePresence>
          </Flex>
          
          {/* Carousel navigation */}
          <Flex justify="center" align="center" mt={4} gap={6}>
            <IconButton
              icon={<FaChevronLeft />}
              onClick={handlePrev}
              aria-label="Previous step"
              variant="ghost"
              colorScheme="blue"
              borderRadius="full"
              size="lg"
              _hover={{
                bg: useColorModeValue("blue.50", "blue.900"),
                transform: "scale(1.1)"
              }}
            />
            
            <HStack spacing={2}>
              {approachSteps.map((_, index) => (
                <MotionCircle
                  key={index}
                  size="10px"
                  bg={activeStep === index 
                    ? useColorModeValue("blue.500", "blue.400") 
                    : useColorModeValue("gray.300", "gray.600")}
                  cursor="pointer"
                  onClick={() => setActiveStep(index)}
                  transition="all 0.2s"
                  _hover={{ transform: 'scale(1.2)' }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </HStack>
            
            <IconButton
              icon={<FaChevronRight />}
              onClick={handleNext}
              aria-label="Next step"
              variant="ghost"
              colorScheme="blue"
              borderRadius="full"
              size="lg"
              _hover={{
                bg: useColorModeValue("blue.50", "blue.900"),
                transform: "scale(1.1)"
              }}
            />
          </Flex>
        </MotionBox>
        
        {/* Core principles section */}
        <MotionBox
          variants={itemVariants}
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderTopWidth="1px"
          borderTopColor={glassBorder}
          overflow="hidden"
          boxShadow="xl"
          position="relative"
          // mb={6}
        >
          <Box
            p={8}
            position="relative"
            zIndex="1"
          >
            <VStack spacing={2} align="center" mb={6}>
              <Heading
                fontSize="xl"
                fontWeight="semibold"
                textAlign="center"
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Core Principles
              </Heading>
              
              <Text
                fontSize="sm"
                textAlign="center"
                color={useColorModeValue("gray.600", "gray.400")}
                maxW="2xl"
              >
                The fundamental values that guide my work and ensure consistent quality
              </Text>
            </VStack>
            
            {/* <Box mt={6}>
              <Flex 
                flexWrap="wrap" 
                justify="center" 
                gap={4}
              >
                {corePrinciples.map((principle, index) => (
                  <Box 
                    key={index} 
                    width={{ base: "100%", md: "calc(50% - 16px)", lg: "calc(33.33% - 16px)" }}
                  >
                    <PrincipleCard
                      principle={principle}
                      index={index}
                    />
                  </Box>
                ))}
              </Flex>
            </Box> */}
            <MotionSimpleGrid 
              columns={principlesColumns} 
              spacing={4}
              px={{ base: 0, md: 8}}
              mt={6}
              variants={itemVariants}
            >
              {corePrinciples.map((principle, index) => (
              <PrincipleCard
                key={index}
                principle={principle}
                index={index}
              />
              ))}
            </MotionSimpleGrid>
          </Box>
          
          {/* CTA section */}
          <Box
            p={6}
            borderTopWidth="1px"
            borderColor={glassBorder}
            bg={useColorModeValue("rgba(0, 0, 0, 0.03)", "rgba(255, 255, 255, 0.03)")}
            position="relative"
            zIndex="1"
          >
            <Flex 
              direction={{ base: "column", md: "row" }}
              align="center"
              justify="space-between"
              gap={4}
            >
              <HStack spacing={3}>
                <Icon 
                  as={FaRocket} 
                  boxSize={6} 
                  color={useColorModeValue("blue.500", "blue.300")} 
                />
                <VStack align="start" spacing={0}>
                  <Text
                    fontSize="md"
                    fontWeight="600"
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Ready to start your project?
                  </Text>
                  <Text
                    fontSize="sm"
                    color={useColorModeValue("gray.600", "gray.400")}
                  >
                    Let's discuss how my approach can help bring your ideas to life.
                  </Text>
                </VStack>
              </HStack>
              
              <Button
                as={RouterLink}
                to="/contact"
                rightIcon={<MdArrowOutward />}
                colorScheme="blue"
                variant="solid"
                size="md"
                borderRadius="full"
                bgGradient={accentGradient}
                _hover={{
                  bgGradient: accentGradient,
                  opacity: 0.9,
                  transform: 'translateY(-2px)',
                  boxShadow: 'lg'
                }}
              >
                Start a Conversation
              </Button>
            </Flex>
          </Box>
        </MotionBox>
      </MotionBox>

      {/* Testimonial or success metrics section */}
      <MotionBox
        variants={itemVariants}
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="md"
        position="relative"
        p={6}
        mt={2}
      >
        <Flex 
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          gap={4}
        >
          <VStack align={{ base: "center", md: "start" }} spacing={1}>
            <Text
              fontSize="sm"
              fontWeight="500"
              color={useColorModeValue("gray.500", "gray.400")}
              textTransform="uppercase"
              letterSpacing="wider"
            >
              Proven Results
            </Text>
            <Heading
              fontSize="xl"
              color={useColorModeValue("gray.700", "gray.200")}
            >
              This approach has delivered success
            </Heading>
            <Text
              fontSize="sm"
              color={useColorModeValue("gray.600", "gray.400")}
            >
              See how this methodology has helped businesses achieve their goals
            </Text>
          </VStack>
          
          <Button
            as={RouterLink}
            to="/projects"
            rightIcon={<FaArrowRight />}
            variant="outline"
            size="sm"
            borderRadius="full"
            borderColor={useColorModeValue("blue.400", "blue.300")}
            color={useColorModeValue("blue.600", "blue.300")}
            _hover={{
              bg: useColorModeValue("blue.50", "rgba(66, 153, 225, 0.1)"),
              transform: 'translateY(-2px)',
            }}
          >
            View Case Studies
          </Button>
        </Flex>
      </MotionBox>
      
      {/* Modal for step details */}
      <StepDetailModal 
        isOpen={isOpen} 
        onClose={onClose} 
        step={selectedStep} 
      />
    </Box>
  );
};

export default Approach;