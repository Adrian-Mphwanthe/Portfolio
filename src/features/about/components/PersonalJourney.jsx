import { 
  Box, 
  Flex, 
  HStack,  
  Icon, 
  Text, 
  VStack, 
  useColorModeValue,
  Container,
  Heading,
  Divider,
  Badge,
  SimpleGrid,
  Circle,
  List,
  ListItem,
  ListIcon
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MdCircle, MdTimeline, MdSchool, MdWork, MdLightbulb, MdCode, MdTrendingUp } from 'react-icons/md';
import { FaLaptopCode, FaNetworkWired, FaGraduationCap, FaRocket } from 'react-icons/fa';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);

// Timeline data
const timelineEvents = [
  {
    year: "2015",
    title: "Started Coding Journey",
    description: "Discovered my passion for programming and began learning the fundamentals of web development.",
    icon: MdCode,
    color: "blue"
  },
  {
    year: "2017",
    title: "Computer Science Degree",
    description: "Graduated with honors in Computer Science, specializing in software engineering and network architecture.",
    icon: FaGraduationCap,
    color: "purple"
  },
  {
    year: "2019",
    title: "First Startup Venture",
    description: "Co-founded my first tech startup, developing innovative solutions for local businesses.",
    icon: FaRocket,
    color: "green"
  },
  {
    year: "2022",
    title: "Expanded Tech Portfolio",
    description: "Broadened my expertise to include cloud architecture, AI integration, and enterprise solutions.",
    icon: MdTrendingUp,
    color: "orange"
  }
];

// Key skills
const keySkills = [
  "Problem Solving",
  "System Design",
  "Technical Leadership",
  "Business Strategy",
  "Innovation",
  "User Experience"
];

const PersonalJourney = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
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
  const accentGradient = useColorModeValue(
    "linear(to-r, cyan.400, blue.500, purple.600)", 
    "linear(to-r, cyan.300, blue.400, purple.500)"
  );
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(45, 55, 72, 0.8)"
  );
  const timelineBg = useColorModeValue(
    "rgba(237, 242, 247, 0.8)", 
    "rgba(45, 55, 72, 0.5)"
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
        animate={inView ? "visible" : "hidden"}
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
          width="200px"
          height="200px"
          borderRadius="full"
          bg="blue.400"
          opacity="0.1"
          filter="blur(60px)"
          zIndex="0"
        />
        
        <Box
          position="absolute"
          bottom="-60px"
          left="-60px"
          width="180px"
          height="180px"
          borderRadius="full"
          bg="purple.500"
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
          <VStack spacing={1} align="center" mb={6}>
            {/* <MotionBadge
              colorScheme="purple"
              variant="subtle"
              px={3}
              py={1}
              borderRadius="full"
              textTransform="uppercase"
              letterSpacing="wider"
              fontSize="xs"
              mb={2}
            >
              My Story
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
              My Story
            </Text>
            
            <MotionHeading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="bold"
              textAlign="center"
              bgGradient={accentGradient}
              bgClip="text"
            >
              Personal Journey
            </MotionHeading>
            
            <MotionText
              fontSize="md"
              color={useColorModeValue("gray.600", "gray.300")}
              textAlign="center"
              maxW="2xl"
              mt={3}
            >
              My path in technology and entrepreneurship has been shaped by curiosity, 
              determination, and a passion for creating impactful solutions.
            </MotionText>
          </VStack>
          
          {/* Professional identity */}
          <MotionBox
            variants={itemVariants}
            mb={8}
          >
            <HStack
              justify="center"
              bg={useColorModeValue("blue.50", "blue.900")}
              borderRadius="full"
              py={2}
              px={6}
              spacing={3}
              maxW="max-content"
              mx="auto"
              borderWidth="1px"
              borderColor={useColorModeValue("blue.100", "blue.700")}
              boxShadow="sm"
            >
              <Icon 
                as={FaLaptopCode} 
                color={useColorModeValue("blue.500", "blue.300")} 
                boxSize={5}
              />
              <Text 
                fontWeight="medium"
                color={useColorModeValue("blue.700", "blue.200")}
              >
                {/* Software Developer */}
                Developer
              </Text>
              <Circle size="6px" bg={useColorModeValue("gray.300", "gray.600")} />
              <Icon 
                as={MdWork} 
                color={useColorModeValue("purple.500", "purple.300")} 
                boxSize={5}
              />
              <Text 
                fontWeight="medium"
                color={useColorModeValue("purple.700", "purple.200")}
              >
                Entrepreneur
              </Text>
              {/* <Circle size="6px" bg={useColorModeValue("gray.300", "gray.600")} /> */}
              {/* <Icon 
                as={FaNetworkWired} 
                color={useColorModeValue("green.500", "green.300")} 
                boxSize={5}
              />
              <Text 
                fontWeight="medium"
                color={useColorModeValue("green.700", "green.200")}
              >
                Tech Enthusiast
              </Text> */}
            </HStack>
          </MotionBox>
          
          {/* Journey narrative */}
          <MotionBox
            variants={itemVariants}
            bg={cardBg}
            borderRadius="lg"
            p={6}
            boxShadow="sm"
            mb={8}
          >
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              <VStack align="start" spacing={4}>
                <Heading 
                  size="md" 
                  color={useColorModeValue("gray.700", "gray.200")}
                  display="flex"
                  alignItems="center"
                >
                  <Icon as={MdLightbulb} mr={2} color={useColorModeValue("yellow.500", "yellow.300")} />
                  The Beginning
                </Heading>
                <Text color={useColorModeValue("gray.600", "gray.300")}>
                  My passion for technology began at a young age when I first laid hands on a computer. 
                  What started as curiosity quickly evolved into a deep fascination with how software 
                  could solve real-world problems and transform businesses.
                </Text>
              </VStack>
              
              <VStack align="start" spacing={4}>
                <Heading 
                  size="md" 
                  color={useColorModeValue("gray.700", "gray.200")}
                  display="flex"
                  alignItems="center"
                >
                  <Icon as={MdSchool} mr={2} color={useColorModeValue("blue.500", "blue.300")} />
                  Growth & Learning
                </Heading>
                <Text color={useColorModeValue("gray.600", "gray.300")}>
                  Throughout my career, I've embraced continuous learning and growth, 
                  working on diverse projects from startups to enterprise applications. 
                  Each experience has shaped my skills and perspective, driving me to 
                  create innovative solutions that address real-world challenges.
                </Text>
              </VStack>
            </SimpleGrid>
          </MotionBox>
          
          {/* Timeline */}
          <MotionHeading
            size="md"
            mb={4}
            textAlign="center"
            color={useColorModeValue("gray.700", "gray.200")}
            variants={itemVariants}
          >
            Key Milestones
          </MotionHeading>
          
          <MotionBox
            variants={itemVariants}
            position="relative"
            pb={4}
          >
            {/* Timeline center line */}
            <Box
              position="absolute"
              left="50%"
              top="0"
              bottom="0"
              width="2px"
              bg={useColorModeValue("gray.100", "gray.700")}
              transform="translateX(-50%)"
              display={"block"} // {{ base: "none", md: "block" }}
              zIndex={0}
            />

            
            {/* Timeline events */}
            <VStack spacing={6} position="relative" align="stretch" zIndex={1}>
              {timelineEvents.map((event, index) => (
                <MotionBox
                  key={index}
                  variants={itemVariants}
                  custom={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  <Flex 
                    direction={{ base: "column", md: index % 2 === 0 ? "row" : "row-reverse" }}
                    align="center"
                    justify="center"
                    position="relative"
                  >
                    {/* Timeline dot for mobile */}
                    <Circle
                      size="40px"
                      bg={useColorModeValue(`${event.color}.50`, `${event.color}.900`)}
                      color={useColorModeValue(`${event.color}.500`, `${event.color}.200`)}
                      borderWidth="2px"
                      borderColor={useColorModeValue(`${event.color}.200`, `${event.color}.700`)}
                      display={{ base: "flex", md: "none" }}
                      mb={4}
                    >
                      <Icon as={event.icon} boxSize={5} />
                    </Circle>
                    
                    {/* Year indicator - mobile only */}
                    <Badge
                      colorScheme={event.color}
                      fontSize="sm"
                      mb={2}
                      display={{ base: "inline-flex", md: "none" }}
                    >
                      {event.year}
                    </Badge>
                    
                    {/* Content card */}
                    <Box
                      width={{ base: "100%", md: "42%" }}
                      bg={timelineBg}
                      p={4}
                      borderRadius="md"
                      boxShadow="sm"
                      borderWidth="1px"
                      borderColor={glassBorder}
                      position="relative"
                    >
                      <Heading size="sm" mb={2} color={useColorModeValue(`${event.color}.600`, `${event.color}.300`)}>
                        {event.title}
                      </Heading>
                      <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                        {event.description}
                      </Text>
                    </Box>
                    
                    {/* Center elements - desktop only */}
                    <Flex
                      direction="column"
                      align="center"
                      justify="center"
                      width="16%"
                      display={{ base: "none", md: "flex" }}
                    >
                      <Badge
                        colorScheme={event.color}
                        fontSize="sm"
                        mb={2}
                      >
                        {event.year}
                      </Badge>
                      <Circle
                        size="50px"
                        bg={useColorModeValue(`${event.color}.50`, `${event.color}.900`)}
                        color={useColorModeValue(`${event.color}.500`, `${event.color}.200`)}
                        borderWidth="2px"
                        borderColor={useColorModeValue(`${event.color}.200`, `${event.color}.700`)}
                        boxShadow="md"
                      >
                        <Icon as={event.icon} boxSize={6} />
                      </Circle>
                    </Flex>
                    
                    {/* Empty space for alternating layout */}
                    <Box
                      width={{ base: "0%", md: "42%" }}
                      display={{ base: "none", md: "block" }}
                    />
                  </Flex>
                </MotionBox>
              ))}
            </VStack>
            </MotionBox>
          
          {/* Skills and philosophy section */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} mt={10}>
            {/* Key skills */}
            <MotionBox
              variants={itemVariants}
              bg={cardBg}
              borderRadius="lg"
              p={6}
              boxShadow="sm"
              borderWidth="1px"
              borderColor={glassBorder}
            >
              <Heading 
                size="md" 
                mb={4}
                color={useColorModeValue("gray.700", "gray.200")}
                display="flex"
                alignItems="center"
              >
                <Icon as={MdCode} mr={2} color={useColorModeValue("blue.500", "blue.300")} />
                Core Competencies
              </Heading>
              
              <SimpleGrid columns={2} spacing={3}>
                {keySkills.map((skill, index) => (
                  <HStack key={index} align="center">
                    <Circle size="8px" bg={useColorModeValue("blue.400", "blue.500")} />
                    <Text fontSize="sm" color={useColorModeValue("gray.700", "gray.300")}>
                      {skill}
                    </Text>
                  </HStack>
                ))}
              </SimpleGrid>
            </MotionBox>
            
            {/* Philosophy */}
            <MotionBox
              variants={itemVariants}
              bg={cardBg}
              borderRadius="lg"
              p={6}
              boxShadow="sm"
              borderWidth="1px"
              borderColor={glassBorder}
            >
              <Heading 
                size="md" 
                mb={4}
                color={useColorModeValue("gray.700", "gray.200")}
                display="flex"
                alignItems="center"
              >
                <Icon as={MdLightbulb} mr={2} color={useColorModeValue("yellow.500", "yellow.300")} />
                My Philosophy
              </Heading>
              
              <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")} mb={3}>
                I believe in creating technology that makes a meaningful difference. My approach combines:
              </Text>
              
              <List spacing={2}>
                <ListItem display="flex" alignItems="center">
                  <ListIcon as={MdCircle} color={useColorModeValue("green.500", "green.300")} fontSize="xs" />
                  <Text fontSize="sm" color={useColorModeValue("gray.700", "gray.300")}>
                    <strong>Innovation with purpose</strong> - Technology should solve real problems
                  </Text>
                </ListItem>
                <ListItem display="flex" alignItems="center">
                  <ListIcon as={MdCircle} color={useColorModeValue("green.500", "green.300")} fontSize="xs" />
                  <Text fontSize="sm" color={useColorModeValue("gray.700", "gray.300")}>
                    <strong>User-centered design</strong> - People come first in everything I build
                  </Text>
                </ListItem>
                <ListItem display="flex" alignItems="center">
                  <ListIcon as={MdCircle} color={useColorModeValue("green.500", "green.300")} fontSize="xs" />
                  <Text fontSize="sm" color={useColorModeValue("gray.700", "gray.300")}>
                    <strong>Continuous learning</strong> - Embracing new technologies and methodologies
                  </Text>
                </ListItem>
              </List>
            </MotionBox>
          </SimpleGrid>
          
          {/* Future vision */}
          <MotionBox
            variants={itemVariants}
            mt={8}
            bg={useColorModeValue(
              "linear-gradient(to right, rgba(237, 242, 247, 0.8), rgba(226, 232, 240, 0.8))",
              "linear-gradient(to right, rgba(45, 55, 72, 0.8), rgba(74, 85, 104, 0.8))"
            )}
            borderRadius="lg"
            p={6}
            boxShadow="sm"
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
              width="150px"
              height="150px"
              borderRadius="full"
              bg="purple.400"
              opacity="0.1"
              filter="blur(40px)"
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
                  Looking Forward
                </Heading>
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                  As I continue my journey, I'm excited about exploring emerging technologies 
                  like AI, blockchain, and IoT to create solutions that drive positive change 
                  in how we live and work.
                </Text>
              </VStack>
              
              <Box 
                bg={useColorModeValue("blue.50", "blue.900")}
                borderRadius="full"
                p={3}
                borderWidth="1px"
                borderColor={useColorModeValue("blue.100", "blue.700")}
                mt={{ base: 4, md: 0 }}
                ml={{ base: 0, md: 4 }}
              >
                <Icon 
                  as={FaRocket} 
                  boxSize={10} 
                  color={useColorModeValue("blue.500", "blue.300")} 
                />
              </Box>
            </Flex>
          </MotionBox>
          
          {/* Inspirational quote */}
          <MotionBox
            variants={itemVariants}
            textAlign="center"
            mt={8}
            mb={2}
          >
            <Divider mb={6} />
            <Text
              fontSize={{ base: "md", md: "lg" }}
              fontStyle="italic"
              color={useColorModeValue("gray.600", "gray.300")}
              maxW="2xl"
              mx="auto"
            >
              "The journey of innovation is never complete. Each solution creates new possibilities, 
              and each challenge presents an opportunity to grow."
            </Text>
            <Text
              fontSize="sm"
              fontWeight="bold"
              color={useColorModeValue("gray.500", "gray.400")}
              mt={2}
              letterSpacing="wider"
              textTransform="uppercase"
            >
              #NeverStopBuilding
            </Text>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default PersonalJourney;