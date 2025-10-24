import { 
  Box, 
  Heading,
  Image,
  VStack, 
  Text, 
  Tag,
  useColorModeValue, 
  SimpleGrid,
  Container,
  Flex,
  Icon,
  Badge,
  HStack,
  Circle,
  Divider,
  Button,
  Tooltip,
  List,
  ListItem,
  ListIcon
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaBriefcase, 
  FaBuilding, 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaTools, 
  FaLaptopCode, 
  FaNetworkWired, 
  FaServer, 
  FaChartLine, 
  FaLink 
} from 'react-icons/fa';
import { 
  MdWork, 
  MdBusinessCenter, 
  MdCheckCircle, 
  MdTimeline, 
  MdLocationOn, 
  MdArrowForward 
} from 'react-icons/md';

import GrubixImage from '../../../assets/work/Grubix.png';
import OsynsioImage from '../../../assets/work/osynsio-logo.png';
import CocacolaImage from '../../../assets/work/Cocacola.jpg';


// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionImage = motion(Image);

// Enhanced work experience data
const experiences = [
  {
    id: 1,
    imageUrl: OsynsioImage,
    position: 'Senior Software Engineer',
    company: 'Osynsio Inc.',
    location: 'Lilongwe, Malawi',
    type: 'Full-time',
    period: '2020 - Present',
    description: 'Led development of scalable web applications using React and Node.js. Implemented CI/CD pipelines and mentored junior developers.',
    responsibilities: [
      'Architected and developed cloud-based SaaS solutions for enterprise clients',
      'Led a team of 5 developers, implementing agile methodologies and best practices',
      'Reduced application load time by 40% through performance optimization',
      'Implemented automated testing and CI/CD pipelines, improving deployment efficiency'
    ],
    technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'Docker'],
    color: 'blue'
  },
  {
    id: 2,
    imageUrl: CocacolaImage,
    position: 'IT Assistant',
    company: 'Coca Cola MW',
    location: 'Blantyre, Malawi',
    type: 'Full-time',
    period: '2018 - 2020',
    description: 'Developed and maintained multiple features for a SaaS platform. Collaborated closely with product managers and designers to deliver high-quality software.',
    responsibilities: [
      'Developed key features for the company\'s flagship product using React and TypeScript',
      'Collaborated with UX designers to implement responsive, accessible interfaces',
      'Optimized database queries, improving system performance by 25%',
      'Participated in code reviews and mentored junior developers'
    ],
    technologies: ['JavaScript', 'React', 'PostgreSQL', 'Express', 'Git'],
    color: 'purple'
  },
  {
    id: 3,
    imageUrl: GrubixImage,
    position: 'Technical Co-Founder',
    company: 'Grubix',
    location: 'Lilongwe, Malawi',
    type: 'Entrepreneurship',
    period: '2016 - 2018',
    description: 'Co-founded a technology startup focused on developing innovative solutions for local businesses. Led product development and technical strategy.',
    responsibilities: [
      'Developed the company\'s core product from concept to market-ready solution',
      'Built and led the technical team, establishing development processes',
      'Secured seed funding through successful pitch presentations',
      'Implemented analytics to drive data-based product decisions'
    ],
    technologies: ['Full-Stack Development', 'Business Strategy', 'Product Management', 'UX/UI'],
    color: 'green'
  }
];

// Work experience card component
const ExperienceCard = ({ work, index }) => {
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
  const headerBg = useColorModeValue(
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
  
  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.5,
        delay: 0.2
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
          bg={`${work.color}.400`}
          opacity="0.1"
          filter="blur(30px)"
          zIndex="0"
        />
        
        {/* Header section with logo */}
        <Box
          bg={headerBg}
          p={6}
          borderBottomWidth="1px"
          borderColor={glassBorder}
          position="relative"
          zIndex="1"
        >
          <Flex 
            direction={{ base: "column", sm: "row" }}
            align={{ base: "center", sm: "flex-start" }}
            justify="space-between"
          >
            <VStack align={{ base: "center", sm: "flex-start" }} spacing={1}>
              <MotionHeading
                as="h3"
                size="md"
                color={useColorModeValue("gray.700", "white")}
                variants={itemVariants}
              >
                {work.position}
              </MotionHeading>
              
              <MotionFlex
                align="center"
                variants={itemVariants}
              >
                <Icon 
                  as={FaBuilding} 
                  color={useColorModeValue(`${work.color}.500`, `${work.color}.300`)}
                  mr={2}
                  boxSize={4}
                />
                <Text 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.300")}
                >
                  {work.company}
                </Text>
              </MotionFlex>
              
              <HStack spacing={4} mt={1}>
                <MotionFlex
                  align="center"
                  fontSize="xs"
                  color={useColorModeValue("gray.500", "gray.400")}
                  variants={itemVariants}
                >
                  <Icon as={FaCalendarAlt} mr={1} boxSize={3} />
                  <Text>{work.period}</Text>
                </MotionFlex>
                
                <MotionFlex
                  align="center"
                  fontSize="xs"
                  color={useColorModeValue("gray.500", "gray.400")}
                  variants={itemVariants}
                >
                  <Icon as={FaMapMarkerAlt} mr={1} boxSize={3} />
                  <Text>{work.location}</Text>
                </MotionFlex>
              </HStack>
            </VStack>
            
            <MotionBox
              mt={{ base: 4, sm: 0 }}
              variants={imageVariants}
            >
              <Circle
                size="70px"
                bg="white"
                p={2}
                borderWidth="1px"
                borderColor={glassBorder}
                boxShadow="md"
              >
                <MotionImage
                  src={work.imageUrl}
                  alt={work.company}
                  objectFit="contain"
                  width="100%"
                  height="100%"
                  borderRadius="md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                />
              </Circle>
            </MotionBox>
          </Flex>
          
          <MotionBadge
            colorScheme={work.color}
            variant="subtle"
            mt={4}
            variants={itemVariants}
          >
            {work.type}
          </MotionBadge>
        </Box>
        
        {/* Content section */}
        <Box p={6} position="relative" zIndex="1">
          <MotionText
            fontSize="sm"
            color={useColorModeValue("gray.600", "gray.300")}
            mb={4}
            variants={itemVariants}
          >
            {work.description}
          </MotionText>
          
          {/* Responsibilities */}
          <MotionBox variants={itemVariants} mb={4}>
            <Heading 
              as="h4" 
              size="xs" 
              color={useColorModeValue("gray.700", "gray.200")}
              mb={2}
              display="flex"
              alignItems="center"
            >
              <Icon as={MdCheckCircle} mr={2} color={useColorModeValue(`${work.color}.500`, `${work.color}.300`)} />
              Key Responsibilities
            </Heading>
            
            <List spacing={2}>
              {work.responsibilities.slice(0, 3).map((responsibility, i) => (
                <ListItem 
                  key={i} 
                  fontSize="xs"
                  color={useColorModeValue("gray.600", "gray.300")}
                  display="flex"
                >
                  <ListIcon 
                    as={MdCheckCircle} 
                    color={useColorModeValue(`${work.color}.400`, `${work.color}.300`)} 
                    mt="3px"
                  />
                  <Text>{responsibility}</Text>
                </ListItem>
              ))}
            </List>
          </MotionBox>
          
          {/* Technologies */}
          <MotionBox variants={itemVariants}>
            <Heading 
              as="h4" 
              size="xs" 
              color={useColorModeValue("gray.700", "gray.200")}
              mb={2}
              display="flex"
              alignItems="center"
            >
              <Icon as={FaTools} mr={2} color={useColorModeValue(`${work.color}.500`, `${work.color}.300`)} />
              Technologies
            </Heading>
            
            <Flex wrap="wrap" gap={2}>
              {work.technologies.map((tech, i) => (
                <Tag
                  key={i}
                  size="sm"
                  colorScheme={work.color}
                  variant="subtle"
                  borderRadius="full"
                >
                  {tech}
                </Tag>
              ))}
            </Flex>
          </MotionBox>
          
          {/* View details button */}
          {/* <MotionBox
            mt={4}
            textAlign="right"
            variants={itemVariants}
          >
            <Button
              as={RouterLink}
              to={`/experience/${work.id}`}
              variant="ghost"
              size="sm"
              colorScheme={work.color}
              rightIcon={<MdArrowForward />}
              _hover={{
                transform: 'translateX(2px)'
              }}
            >
              View Details
            </Button>
          </MotionBox> */}
        </Box>
      </MotionBox>
    </MotionBox>
  );
};

// Main WorkExperience component
const WorkExperience = () => {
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
    <Box w="100%">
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
              Professional Journey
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
              Professional Journey
            </Text>
          
            <MotionHeading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="bold"
              textAlign="center"
              bgGradient={accentGradient}
              bgClip="text"
            >
              Work Experience
            </MotionHeading>
            
            <MotionText
              fontSize="md"
              color={useColorModeValue("gray.600", "gray.300")}
              textAlign="center"
              maxW="2xl"
              mt={2}
            >
              A showcase of my professional experience, entrepreneurial ventures, and the impact
              I've made throughout my career in technology and business.
            </MotionText>
          </VStack>
          
          {/* Experience timeline intro */}
          <MotionBox
            variants={itemVariants}
            mb={8}
          >
            <Flex 
              align="center" 
              mb={4}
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
                Career Timeline
              </Heading>
            </Flex>
            
            <HStack spacing={4} mb={6} wrap="wrap">
              <MotionBadge
                colorScheme="blue"
                display="flex"
                alignItems="center"
                px={3}
                py={2}
                borderRadius="full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon as={FaLaptopCode} mr={2} />
                Software Development
              </MotionBadge>
              
              <MotionBadge
                colorScheme="purple"
                display="flex"
                alignItems="center"
                px={3}
                py={2}
                borderRadius="full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon as={FaNetworkWired} mr={2} />
                Networking
              </MotionBadge>
              
              <MotionBadge
                colorScheme="green"
                display="flex"
                alignItems="center"
                px={3}
                py={2}
                borderRadius="full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon as={MdBusinessCenter} mr={2} />
                Entrepreneurship
              </MotionBadge>
              
              <MotionBadge
                colorScheme="orange"
                display="flex"
                alignItems="center"
                px={3}
                py={2}
                borderRadius="full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon as={FaChartLine} mr={2} />
                Business Strategy
              </MotionBadge>
            </HStack>
            
            <Text
              fontSize="sm"
              color={useColorModeValue("gray.600", "gray.300")}
              mb={4}
            >
              My career spans multiple domains in technology and entrepreneurship, with a focus on creating 
              innovative solutions and driving business growth through technical excellence.
            </Text>
          </MotionBox>
          
          {/* Experience cards */}
          <SimpleGrid 
            columns={{ base: 1, lg: 3 }} 
            spacing={6}
            position="relative"
            zIndex="1"
          >
            {experiences.map((experience, index) => (
              <ExperienceCard 
                key={experience.id}
                work={experience}
                index={index}
              />
            ))}
          </SimpleGrid>
          
          {/* Skills gained section */}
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
              bg="cyan.400"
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
              Key Skills Acquired
            </Heading>
            
            <SimpleGrid 
              columns={{ base: 2, md: 4 }} 
              spacing={4}
              position="relative"
              zIndex="1"
            >
              <VStack align="start">
                <Heading size="xs" color={useColorModeValue("blue.600", "blue.300")}>
                  Technical
                </Heading>
                <List spacing={1}>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Full-Stack Development
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    System Architecture
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Cloud Infrastructure
                  </ListItem>
                </List>
              </VStack>
              
              <VStack align="start">
                <Heading size="xs" color={useColorModeValue("purple.600", "purple.300")}>
                  Leadership
                </Heading>
                <List spacing={1}>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Team Management
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Agile Methodologies
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Mentoring
                  </ListItem>
                </List>
              </VStack>
              
              <VStack align="start">
                <Heading size="xs" color={useColorModeValue("green.600", "green.300")}>
                  Business
                </Heading>
                <List spacing={1}>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Strategic Planning
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Product Development
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Market Analysis
                  </ListItem>
                </List>
              </VStack>
              
              <VStack align="start">
                <Heading size="xs" color={useColorModeValue("orange.600", "orange.300")}>
                  Soft Skills
                </Heading>
                <List spacing={1}>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Problem Solving
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Communication
                  </ListItem>
                  <ListItem fontSize="sm" color={useColorModeValue("gray.600", "gray.300")}>
                    <ListIcon as={MdCheckCircle} color="green.500" />
                    Adaptability
                  </ListItem>
                </List>
              </VStack>
            </SimpleGrid>
          </MotionBox>
          
          {/* Career philosophy */}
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
              "My professional journey has been guided by a passion for solving complex problems through 
              technology and a commitment to creating solutions that deliver real value to users and businesses."
            </Text>
            <Text
              fontSize="sm"
              fontWeight="bold"
              color={useColorModeValue("blue.600", "blue.300")}
              mt={3}
              letterSpacing="wider"
              textTransform="uppercase"
            >
              #BuildingTheFuture
            </Text>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default WorkExperience;