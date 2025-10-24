import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Tag,
  Circle,
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Badge,
  Divider,
  SimpleGrid,
  Button,
  Tooltip
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { 
  FaGraduationCap, 
  FaUniversity, 
  FaAward, 
  FaCertificate, 
  FaBook, 
  FaLaptopCode 
} from 'react-icons/fa';
import { 
  MdSchool, 
  MdTimeline, 
  MdOutlineWorkspacePremium, 
  MdStars, 
  MdOutlineSchool,
  MdDateRange
} from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

// Expanded education data
const educationMilestones = [
  { 
    degree: 'Master of Science in Computer Science', 
    institution: 'DMI-St. John the Baptist University', 
    location: 'Lilongwe, Malawi',
    year: '2018',
    description: 'Specialized in advanced algorithms, distributed systems, and artificial intelligence. Graduated with honors and received recognition for innovative thesis work.',
    achievements: ['Thesis on Distributed Systems', 'GPA: 3.9/4.0', 'Research Assistant'],
    icon: MdSchool,
    color: 'purple'
  },
  { 
    degree: 'Bachelor of Science in Software Engineering', 
    institution: 'DMI-St. John the Baptist University', 
    location: 'Lilongwe, Malawi',
    year: '2016',
    description: 'Comprehensive program covering software development methodologies, computer architecture, networking, and database systems. Participated in multiple hackathons and coding competitions.',
    achievements: ['Dean\'s List', 'Software Engineering Club President', 'Hackathon Winner'],
    icon: FaGraduationCap,
    color: 'blue'
  },
];

// Additional certifications
const certifications = [
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    year: '2021',
    icon: FaCertificate,
    color: 'orange'
  },
  {
    name: 'Professional Scrum Master',
    issuer: 'Scrum.org',
    year: '2020',
    icon: FaAward,
    color: 'green'
  },
  {
    name: 'Full Stack Development',
    issuer: 'Udacity',
    year: '2019',
    icon: FaLaptopCode,
    color: 'blue'
  }
];

// Education timeline item component
const EducationTimelineItem = ({ milestone, isLast, index }) => {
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
  const timelineBg = useColorModeValue(
    `${milestone.color}.50`, 
    `${milestone.color}.900`
  );
  const timelineBorder = useColorModeValue(
    `${milestone.color}.200`, 
    `${milestone.color}.700`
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };
  
  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 10,
        delay: index * 0.2
      }
    }
  };
  
  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: "100%",
      transition: { duration: 0.8, delay: index * 0.2 + 0.3 }
    }
  };

  return (
    <HStack 
      align="start" 
      spacing={4}
      ref={ref}
    >
      {/* Timeline visual elements */}
      {/* <VStack spacing={0} align="center" pt={4} position="relative">
        <MotionCircle 
          size={10} 
          bg={timelineBg}
          color={useColorModeValue(`${milestone.color}.600`, `${milestone.color}.200`)}
          borderWidth="2px"
          borderColor={timelineBorder}
          boxShadow="md"
          variants={circleVariants}
          initial="hidden"
          animate={controls}
          zIndex={2}
        >
          <Icon as={milestone.icon} boxSize={4} />
        </MotionCircle>
        
        {!isLast && (
          <MotionBox 
            w="2px" 
            position="absolute"
            top="40px"
            bottom={0}
            bg={useColorModeValue(`${milestone.color}.200`, `${milestone.color}.700`)}
            variants={lineVariants}
            initial="hidden"
            animate={controls}
            zIndex={1}
          />
        )}
      </VStack> */}

      {/* Education card */}
      <MotionBox
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        flex={1}
        mb={!isLast ? 8 : 0}
        width="100%"
      >
        <MotionBox
          bg={cardBg}
          backdropFilter="blur(10px)"
          borderRadius="lg"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="lg"
          position="relative"
          variants={itemVariants}
        >
          {/* Decorative accent */}
          <Box
            position="absolute"
            top="0"
            left="0"
            right="0"
            height="4px"
            bgGradient={`linear(to-r, ${milestone.color}.400, ${milestone.color}.600)`}
          />
          
          {/* Card content */}
          <Box p={5}>
            <Flex 
              justify="space-between" 
              align={{ base: "start", sm: "center" }}
              direction={{ base: "column", sm: "row" }}
              mb={3}
            >
              <MotionHeading
                as="h3"
                size="md"
                color={useColorModeValue("gray.700", "white")}
                variants={itemVariants}
              >
                {milestone.degree}
              </MotionHeading>
              
              <MotionBadge
                colorScheme={milestone.color}
                display="flex"
                alignItems="center"
                px={3}
                py={1}
                borderRadius="full"
                mt={{ base: 2, sm: 0 }}
                variants={itemVariants}
              >
                <Icon as={MdDateRange} mr={1} />
                {milestone.year}
              </MotionBadge>
            </Flex>
            
            <MotionFlex
              align="center"
              mb={4}
              variants={itemVariants}
            >
              <Icon 
                as={FaUniversity} 
                color={useColorModeValue(`${milestone.color}.500`, `${milestone.color}.300`)}
                mr={2}
              />
              <Text 
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.600", "gray.300")}
              >
                {milestone.institution}, {milestone.location}
              </Text>
            </MotionFlex>
            
            <MotionText
              fontSize="sm"
              color={useColorModeValue("gray.600", "gray.300")}
              mb={4}
              variants={itemVariants}
            >
              {milestone.description}
            </MotionText>
            
            {/* Achievements */}
            <MotionBox variants={itemVariants}>
              <Text
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.200")}
                mb={2}
              >
                Key Achievements:
              </Text>
              
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={2}>
                {milestone.achievements.map((achievement, i) => (
                  <HStack key={i} align="center">
                    <Icon 
                      as={MdStars} 
                      color={useColorModeValue(`${milestone.color}.500`, `${milestone.color}.300`)}
                      boxSize={3}
                    />
                    <Text 
                      fontSize="xs"
                      color={useColorModeValue("gray.600", "gray.300")}
                    >
                      {achievement}
                    </Text>
                  </HStack>
                ))}
              </SimpleGrid>
            </MotionBox>
          </Box>
        </MotionBox>
      </MotionBox>
    </HStack>
  );
};

// Certification item component
const CertificationItem = ({ certification, index }) => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: index * 0.1 }
    }
  };
  
  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={itemVariants}
      bg={useColorModeValue(`${certification.color}.50`, `${certification.color}.900`)}
      borderRadius="lg"
      borderWidth="1px"
      borderColor={useColorModeValue(`${certification.color}.100`, `${certification.color}.700`)}
      p={4}
      boxShadow="sm"
      transition="all 0.3s"
      _hover={{ transform: 'translateY(-2px)', boxShadow: 'md' }}
    >
      <Flex align="center" mb={2}>
        <Circle
          size="40px"
          bg={useColorModeValue("white", "gray.800")}
          color={useColorModeValue(`${certification.color}.500`, `${certification.color}.300`)}
          mr={3}
          boxShadow="sm"
        >
          <Icon as={certification.icon} boxSize={5} />
        </Circle>
        
        <VStack align="start" spacing={0}>
          <Text
            fontWeight="medium"
            fontSize="sm"
            color={useColorModeValue("gray.700", "white")}
          >
            {certification.name}
          </Text>
          
          <Text
            fontSize="xs"
            color={useColorModeValue("gray.600", "gray.300")}
          >
            {certification.issuer} • {certification.year}
          </Text>
        </VStack>
      </Flex>
    </MotionBox>
  );
};

// Main Education component
const Education = () => {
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

  return (
    <Box maxW="100%" >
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
          bg="purple.400"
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
            <VStack spacing={2} align="center" mb={8} >
              {/* <MotionBadge
                colorScheme="blue"
                variant="subtle"
                px={3}
                py={1}
                borderRadius="full"
                textTransform="uppercase"
                letterSpacing="wider"
                fontSize="xs"
                mb={1}
              >
                Academic Background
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
                Academic Background
              </Text>
              
              <MotionHeading
                as="h2"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                textAlign="center"
                bgGradient={accentGradient}
                bgClip="text"
              >
                Education & Certifications
              </MotionHeading>
              
              <MotionText
                fontSize="md"
                color={useColorModeValue("gray.600", "gray.300")}
                textAlign="center"
                maxW="2xl"
                mt={2}
              >
                My academic journey and professional certifications that have shaped my expertise
                in software development, entrepreneurship, and technology.
              </MotionText>
            </VStack>
            
            {/* Education timeline */}
            <MotionBox
              variants={itemVariants}
              position="relative"
              zIndex="1"
              mb={10}
              maxW={"3xl"} mx={"auto"}
            >
              <Flex 
                align="center" 
                mb={6}
              >
                <Icon 
                  as={MdTimeline} 
                  color={useColorModeValue("blue.500", "blue.300")} 
                  boxSize={5}
                  mr={2}
                />
                <Heading 
                  size="md" 
                  color={useColorModeValue("gray.700", "gray.200")}
                >
                  Academic Timeline
                </Heading>
              </Flex>
              
              <VStack 
                spacing={0} 
                align="stretch"
                
              >
                {educationMilestones.map((milestone, index) => (
                  <EducationTimelineItem 
                    key={index}
                    milestone={milestone}
                    isLast={index === educationMilestones.length - 1}
                    index={index}
                  />
                ))}
              </VStack>
            </MotionBox>
            
            {/* Certifications section */}
            <MotionBox
              variants={itemVariants}
              position="relative"
              zIndex="1"
              mb={6}
            >
              <Flex 
                align="center" 
                mb={6}
              >
                <Icon 
                  as={MdOutlineWorkspacePremium} 
                  color={useColorModeValue("purple.500", "purple.300")} 
                  boxSize={5}
                  mr={2}
                />
                <Heading 
                  size="md" 
                  color={useColorModeValue("gray.700", "gray.200")}
                >
                  Professional Certifications
                </Heading>
              </Flex>
              
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                {certifications.map((certification, index) => (
                  <CertificationItem 
                    key={index}
                    certification={certification}
                    index={index}
                  />
                ))}
              </SimpleGrid>
            </MotionBox>
            
            {/* Continuous learning section */}
            <MotionBox
              variants={itemVariants}
              mt={2}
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
                bg="green.400"
                opacity="0.1"
                filter="blur(30px)"
                zIndex="0"
              />
              
              <Flex 
                direction={{ base: "column", md: "row" }} 
                align="center" 
                justify="space-between"
                position="relative"
                zIndex="1"
              >
                <VStack align={{ base: "center", md: "start" }} spacing={3} flex="1">
                  <Heading 
                    size="md" 
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Lifelong Learning
                  </Heading>
                  <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    Beyond formal education, I'm committed to continuous learning through online courses, 
                    workshops, and self-directed study to stay at the forefront of technology trends.
                  </Text>
                </VStack>
                
                <HStack 
                  spacing={3} 
                  mt={{ base: 4, md: 0 }}
                  ml={{ base: 0, md: 4 }}
                >
                  <Tooltip label="View all courses" placement="top">
                    <Button
                      size="sm"
                      colorScheme="green"
                      variant="outline"
                      leftIcon={<Icon as={FaBook} />}
                      _hover={{
                        transform: 'translateY(-2px)',
                        boxShadow: 'md'
                      }}
                    >
                      Online Courses
                    </Button>
                  </Tooltip>
                </HStack>
              </Flex>
            </MotionBox>
            
            {/* Education philosophy */}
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
                "Education is not just about degrees and certifications, but about cultivating 
                a mindset of curiosity and problem-solving that drives innovation and growth."
              </Text>
              <Text
                fontSize="sm"
                fontWeight="bold"
                color={useColorModeValue("purple.600", "purple.300")}
                mt={3}
                letterSpacing="wider"
                textTransform="uppercase"
              >
                #NeverStopLearning
              </Text>
            </MotionBox>
          </MotionBox>
        </MotionBox>
      </Box>
    );
  };
  
  export default Education;