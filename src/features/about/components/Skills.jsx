import { 
  Circle, 
  HStack,
  VStack, 
  Text, 
  Box, 
  Icon,
  useColorModeValue, 
  Heading, 
  Divider,
  Container,
  SimpleGrid,
  Flex,
  Progress,
  Badge,
  Tooltip,
  Grid,
  GridItem
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { 
  MdApps, 
  MdDataset, 
  MdCloud, 
  MdNotes, 
  MdCode, 
  MdStorage, 
  MdDevices, 
  MdBusiness 
} from 'react-icons/md';
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaDatabase, 
  FaAws, 
  FaDocker, 
  FaNetworkWired, 
  FaTools 
} from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiMongodb, SiPostgresql, SiRedis, SiHeroku, SiDigitalocean, SiGooglecloud } from 'react-icons/si';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionProgress = motion(Progress);
const MotionBadge = motion(Badge);

// Expanded skills data with proficiency levels and grouping
const SKILLS_DATA = {
  languages: {
    title: "Languages & Frameworks",
    icon: MdCode,
    iconColor: "blue.500",
    items: [
      { name: "JavaScript", icon: SiJavascript, proficiency: 95, color: "yellow" },
      { name: "TypeScript", icon: SiTypescript, proficiency: 85, color: "blue" },
      { name: "React", icon: FaReact, proficiency: 90, color: "cyan" },
      { name: "Node.js", icon: FaNodeJs, proficiency: 88, color: "green" },
      { name: "Python", icon: FaPython, proficiency: 80, color: "blue" }
    ]
  },
  databases: {
    title: "Databases",
    icon: MdStorage,
    iconColor: "purple.500",
    items: [
      { name: "MongoDB", icon: SiMongodb, proficiency: 92, color: "green" },
      { name: "PostgreSQL", icon: SiPostgresql, proficiency: 85, color: "blue" },
      { name: "MySQL", icon: FaDatabase, proficiency: 88, color: "orange" },
      { name: "Redis", icon: SiRedis, proficiency: 75, color: "red" }
    ]
  },
  cloud: {
    title: "Cloud & DevOps",
    icon: MdCloud,
    iconColor: "cyan.500",
    items: [
      { name: "AWS", icon: FaAws, proficiency: 82, color: "orange" },
      { name: "Docker", icon: FaDocker, proficiency: 85, color: "blue" },
      { name: "Heroku", icon: SiHeroku, proficiency: 90, color: "purple" },
      { name: "Digital Ocean", icon: SiDigitalocean, proficiency: 78, color: "blue" },
      { name: "Google Cloud", icon: SiGooglecloud, proficiency: 75, color: "red" }
    ]
  },
  general: {
    title: "Specialized Skills",
    icon: MdBusiness,
    iconColor: "green.500",
    items: [
      { name: "System Architecture", icon: MdApps, proficiency: 90, color: "blue" },
      { name: "Network Solutions", icon: FaNetworkWired, proficiency: 85, color: "purple" },
      { name: "Project Management", icon: MdNotes, proficiency: 88, color: "green" },
      { name: "DevOps", icon: FaTools, proficiency: 80, color: "orange" }
    ]
  }
};

// Skill category component with glassmorphic styling
const SkillCategory = ({ category, data }) => {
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
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(45, 55, 72, 0.8)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  const iconBg = useColorModeValue(
    "rgba(255, 255, 255, 0.9)", 
    "rgba(26, 32, 44, 0.8)"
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
  
  const progressVariants = {
    hidden: { width: 0 },
    visible: width => ({
      width: `${width}%`,
      transition: { duration: 1, ease: "easeOut" }
    })
  };

  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      bg={cardBg}
      backdropFilter="blur(10px)"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={glassBorder}
      overflow="hidden"
      boxShadow="lg"
      height="100%"
      position="relative"
    >
      {/* Decorative background element */}
      <Box
        position="absolute"
        top="-30px"
        right="-30px"
        width="120px"
        height="120px"
        borderRadius="full"
        bg={data.iconColor}
        opacity="0.1"
        filter="blur(30px)"
        zIndex="0"
      />
      
      {/* Header */}
      <MotionFlex
        align="center"
        p={5}
        borderBottomWidth="1px"
        borderColor={glassBorder}
        bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
        position="relative"
        zIndex="1"
        variants={itemVariants}
      >
        <Circle
          size="50px"
          bg={iconBg}
          borderWidth="1px"
          borderColor={glassBorder}
          boxShadow="md"
          mr={4}
        >
          <Icon as={data.icon} boxSize={6} color={data.iconColor} />
        </Circle>
        <MotionText
          fontSize="xl"
          fontWeight="600"
          color={useColorModeValue("gray.700", "white")}
        >
          {data.title}
        </MotionText>
      </MotionFlex>
      
      {/* Skills list */}
      <VStack
        spacing={4}
        p={5}
        align="stretch"
        position="relative"
        zIndex="1"
      >
        {data.items.map((skill, index) => (
          <MotionBox
            key={index}
            variants={itemVariants}
            custom={index}
          >
            <Flex justify="space-between" align="center" mb={1}>
              <HStack>
                <Icon 
                  as={skill.icon} 
                  color={useColorModeValue(`${skill.color}.500`, `${skill.color}.300`)} 
                  boxSize={4}
                />
                <Text 
                  fontWeight="500"
                  fontSize="sm"
                  color={useColorModeValue("gray.700", "gray.200")}
                >
                  {skill.name}
                </Text>
              </HStack>
              <Tooltip label={`${skill.proficiency}% proficiency`} placement="top">
                <MotionBadge
                  colorScheme={skill.color}
                  variant="subtle"
                  size="sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill.proficiency}%
                </MotionBadge>
              </Tooltip>
            </Flex>
            
            <Box position="relative" h="8px" w="100%">
              <Box
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
                borderRadius="full"
                bg={useColorModeValue("gray.100", "gray.700")}
              />
              <MotionBox
                position="absolute"
                top="0"
                left="0"
                bottom="0"
                borderRadius="full"
                bg={useColorModeValue(`${skill.color}.400`, `${skill.color}.500`)}
                custom={skill.proficiency}
                variants={progressVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
              />
            </Box>
          </MotionBox>
        ))}
      </VStack>
    </MotionBox>
  );
};

// Main Skills component
const Skills = () => {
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
    <Box 
      maxW="container.xl" 
      // px={{ base: 4, md: 6 }}
    >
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
          bottom="-80px"
          left="-80px"
          width="250px"
          height="250px"
          borderRadius="full"
          bg="purple.500"
          opacity="0.1"
          filter="blur(60px)"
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
              Technical Proficiency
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
              Technical Proficiency
            </Text>
            
            <MotionHeading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="bold"
              textAlign="center"
              bgGradient={accentGradient}
              bgClip="text"
            >
              Professional Skill Set
            </MotionHeading>
            
            <MotionText
              fontSize="md"
              color={useColorModeValue("gray.600", "gray.300")}
              textAlign="center"
              maxW="2xl"
              mt={2}
            >
              A comprehensive overview of my technical expertise and specialized skills
              developed through years of professional experience and continuous learning.
            </MotionText>
          </VStack>
          
          {/* Skills grid */}
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={6}
            position="relative"
            zIndex="1"
          >
            <GridItem>
              <SkillCategory 
                category="languages" 
                data={SKILLS_DATA.languages} 
              />
            </GridItem>
            
            <GridItem>
              <SkillCategory 
                category="databases" 
                data={SKILLS_DATA.databases} 
              />
            </GridItem>
            
            <GridItem>
              <SkillCategory 
                category="cloud" 
                data={SKILLS_DATA.cloud} 
              />
            </GridItem>
            
            <GridItem>
              <SkillCategory 
                category="general" 
                data={SKILLS_DATA.general} 
              />
            </GridItem>
            </Grid>
          
          {/* Additional skills section */}
          <MotionBox
            variants={itemVariants}
            mt={8}
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            borderRadius="lg"
            p={6}
            borderWidth="1px"
            borderColor={glassBorder}
          >
            <Flex 
              direction={{ base: "column", md: "row" }} 
              align="center" 
              justify="space-between"
            >
              <VStack align={{ base: "center", md: "start" }} spacing={3} flex="1">
                <Heading 
                  size="md" 
                  color={useColorModeValue("gray.700", "gray.200")}
                >
                  Continuous Growth
                </Heading>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                  I'm constantly expanding my skill set through ongoing education, 
                  practical application, and staying current with emerging technologies 
                  and industry best practices.
                </Text>
              </VStack>
              
              <HStack 
                spacing={3} 
                mt={{ base: 4, md: 0 }}
                flexWrap="wrap"
                justify={{ base: "center", md: "flex-end" }}
              >
                {["AI/ML", "Blockchain", "IoT", "AR/VR"].map((skill, index) => (
                  <MotionBadge
                    key={index}
                    colorScheme="purple"
                    variant="subtle"
                    px={3}
                    py={2}
                    borderRadius="full"
                    fontSize="sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill}
                  </MotionBadge>
                ))}
              </HStack>
            </Flex>
          </MotionBox>
          
          {/* Skill development philosophy */}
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
              "I believe in mastering fundamentals while embracing innovation. 
              The technology landscape evolves rapidly, but strong core skills 
              provide the foundation for adapting to any new challenge."
            </Text>
            <Text
              fontSize="sm"
              fontWeight="bold"
              color={useColorModeValue("blue.600", "blue.300")}
              mt={3}
              letterSpacing="wider"
              textTransform="uppercase"
            >
              #AlwaysLearning
            </Text>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default Skills;