import { useState, useRef, useEffect } from 'react';
import {
  Box,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  Center,
  Icon,
  useColorModeValue,
  Heading,
  Badge,
  Flex,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  List,
  ListItem,
  ListIcon,
  Divider,
  Container,
  useBreakpointValue,
  chakra,
  Tooltip
} from '@chakra-ui/react';
import { 
  BiCodeAlt, 
  BiBulb, 
  BiChart, 
  BiUserVoice,
  BiNetworkChart,
  BiServer,
  BiDevices,
  BiCloud,
  BiCheck,
  BiLinkExternal
} from 'react-icons/bi';
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaDatabase, 
  FaNetworkWired,
  FaChartLine,
  FaUsers,
  FaLightbulb,
  FaArrowRight
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionIcon = motion(Icon);

// // Enhanced expertise data with more detailed information
const expertiseList = [
  {
    id: 'software-dev',
    icon: BiCodeAlt,
    secondaryIcon: FaReact,
    icon_color: "blue.500",
    title: 'Software Development',
    description: 'Building scalable, efficient applications with modern frameworks and clean architecture principles.',
    skills: ['React', 'Node.js', 'Python', 'TypeScript', 'REST APIs'],
    detailedDescription: 'I specialize in creating robust software solutions that solve real-world problems. My approach combines technical excellence with a deep understanding of user needs to deliver applications that are not only functional but also intuitive and enjoyable to use.',
    keyAchievements: [
      'Developed enterprise-level applications serving thousands of users',
      'Implemented microservices architecture for improved scalability',
      'Reduced application load time by 40% through optimization techniques',
      'Created reusable component libraries to accelerate development'
    ],
    tools: ['React', 'Node.js', 'Python', 'TypeScript', 'GraphQL', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS'],
    methodologies: ['Agile/Scrum', 'Test-Driven Development', 'CI/CD', 'Microservices']
  },
  {
    id: 'network-eng',
    icon: BiNetworkChart,
    secondaryIcon: FaNetworkWired,
    icon_color: "purple.500",
    title: 'Network Engineering',
    description: 'Designing and implementing secure, high-performance network infrastructure for businesses.',
    skills: ['Cisco', 'Network Security', 'VPNs', 'Routing', 'Switching'],
    detailedDescription: 'I design and implement robust network solutions that form the backbone of modern digital businesses. My expertise ensures reliable, secure, and efficient communication systems that support organizational goals and growth.',
    keyAchievements: [
      'Designed and implemented enterprise-wide network infrastructure for multinational companies',
      'Reduced network downtime by 99.9% through redundant systems implementation',
      'Secured corporate networks against advanced persistent threats',
      'Optimized network performance resulting in 35% bandwidth improvement'
    ],
    tools: ['Cisco IOS', 'Juniper', 'Wireshark', 'Nmap', 'PfSense', 'VMware NSX', 'AWS VPC'],
    methodologies: ['Network Segmentation', 'Defense in Depth', 'Zero Trust Architecture']
  },
  {
    id: 'business-strategy',
    icon: BiChart,
    secondaryIcon: FaChartLine,
    icon_color: "green.500",
    title: 'Business Strategy',
    description: 'Developing data-driven strategies to optimize operations and drive sustainable growth.',
    skills: ['Market Analysis', 'Growth Hacking', 'KPI Tracking', 'Business Models'],
    detailedDescription: 'I help businesses identify opportunities, overcome challenges, and achieve sustainable growth through strategic planning and execution. My approach combines analytical rigor with creative thinking to develop strategies that deliver measurable results.',
    keyAchievements: [
      'Developed go-to-market strategy resulting in 200% revenue growth',
      'Created business models for successful startup ventures',
      'Implemented data analytics framework for informed decision making',
      'Optimized operational processes reducing costs by 25%'
    ],
    tools: ['Tableau', 'Power BI', 'Google Analytics', 'HubSpot', 'Salesforce'],
    methodologies: ['Lean Canvas', 'SWOT Analysis', 'OKRs', 'Balanced Scorecard']
  },
  {
    id: 'team-leadership',
    icon: BiUserVoice,
    secondaryIcon: FaUsers,
    icon_color: "orange.500",
    title: 'Team Leadership',
    description: 'Leading cross-functional teams with agile methodologies to deliver exceptional results.',
    skills: ['Agile', 'Scrum', 'Mentoring', 'Project Management', 'Communication'],
    detailedDescription: 'I excel at building and leading high-performing teams that consistently deliver exceptional results. My leadership approach focuses on clear communication, empowerment, and creating an environment where innovation thrives.',
    keyAchievements: [
      'Led cross-functional teams of up to 20 professionals',
      'Implemented agile methodologies resulting in 40% faster delivery times',
      'Developed mentorship program improving team retention by 35%',
      'Successfully delivered complex projects under tight deadlines'
    ],
    tools: ['Jira', 'Confluence', 'Slack', 'Trello', 'Microsoft Teams'],
    methodologies: ['Servant Leadership', 'Agile/Scrum', 'Situational Leadership', 'OKRs']
  },
  {
    id: 'cloud-architecture',
    icon: BiCloud,
    secondaryIcon: FaDatabase,
    icon_color: "cyan.500",
    title: 'Cloud Architecture',
    description: 'Architecting cloud-native solutions that are scalable, resilient, and cost-effective.',
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Serverless'],
    detailedDescription: 'I design and implement cloud solutions that leverage the full potential of modern cloud platforms. My architectures focus on scalability, reliability, security, and cost-efficiency to provide maximum business value.',
    keyAchievements: [
      'Migrated legacy systems to cloud platforms reducing infrastructure costs by 60%',
      'Designed serverless architecture for high-traffic applications',
      'Implemented auto-scaling solutions handling 10x traffic spikes seamlessly',
      'Created disaster recovery systems with 99.99% uptime guarantee'
    ],
    tools: ['AWS', 'Azure', 'Google Cloud', 'Terraform', 'Docker', 'Kubernetes', 'Lambda'],
    methodologies: ['Infrastructure as Code', 'Microservices', 'Serverless Architecture', 'DevOps']
  },
  {
    id: 'innovation',
    icon: BiBulb,
    secondaryIcon: FaLightbulb,
    icon_color: "yellow.500",
    title: 'Innovation & Ideation',
    description: 'Transforming concepts into viable products through creative problem-solving and design thinking.',
    skills: ['Design Thinking', 'Prototyping', 'MVP Development', 'User Research'],
    detailedDescription: 'I help transform innovative ideas into tangible products and services through a structured yet creative approach. My process combines design thinking with technical expertise to bring concepts to life efficiently and effectively.',
    keyAchievements: [
      'Facilitated innovation workshops leading to multiple patented technologies',
      'Developed rapid prototyping methodology reducing time-to-market by 50%',
      'Created award-winning product designs solving complex user problems',
      'Implemented user research framework resulting in products with high adoption rates'
    ],
    tools: ['Figma', 'Adobe XD', 'Miro', 'InVision', 'Sketch'],
    methodologies: ['Design Thinking', 'Lean Startup', 'Jobs-to-be-Done', 'IDEO Method']
  },
];

// Expertise detail modal component
const ExpertiseDetailModal = ({ isOpen, onClose, expertise }) => {
  if (!expertise) return null;
  
  const modalBg = useColorModeValue(
    "rgba(255, 255, 255, 0.95)", 
    "rgba(26, 32, 44, 0.95)"
  );
  
  const modalBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  
  const accentColor = expertise.icon_color;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" motionPreset="slideInBottom">
      <ModalOverlay backdropFilter="blur(10px)" bg="rgba(0, 0, 0, 0.3)" />
      <ModalContent
        bg={modalBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={modalBorder}
        boxShadow="xl"
        overflow="hidden"
        mx={4}
      >
        {/* Header with icon and title */}
        <ModalHeader p={0}>
          <Flex 
            align="center" 
            bg={useColorModeValue(`${accentColor.split('.')[0]}.50`, `${accentColor.split('.')[0]}.900`)}
            p={6}
            borderBottomWidth="1px"
            borderColor={modalBorder}
            position="relative"
            overflow="hidden"
          >
            {/* Background decorative elements */}
            <Box
              position="absolute"
              top="-20px"
              right="-20px"
              width="150px"
              height="150px"
              borderRadius="full"
              bg={accentColor}
              opacity="0.2"
              filter="blur(40px)"
            />
            
            <Flex 
              bg={useColorModeValue("white", "gray.800")}
              w="60px"
              h="60px"
              borderRadius="lg"
              align="center"
              justify="center"
              boxShadow="md"
              mr={4}
              position="relative"
              zIndex="1"
            >
              <Icon 
                as={expertise.icon} 
                boxSize={8} 
                color={accentColor}
              />
            </Flex>
            
            <VStack align="start" spacing={1} position="relative" zIndex="1">
              <Heading size="lg" fontWeight="bold" color={useColorModeValue("gray.800", "white")}>
                {expertise.title}
              </Heading>
              <HStack>
                {expertise.skills.slice(0, 3).map((skill, idx) => (
                  <Badge
                    key={idx}
                    colorScheme={accentColor.split('.')[0]}
                    variant="subtle"
                    fontSize="xs"
                    borderRadius="full"
                  >
                    {skill}
                  </Badge>
                ))}
                {expertise.skills.length > 3 && (
                  <Badge
                    colorScheme="gray"
                    variant="subtle"
                    fontSize="xs"
                    borderRadius="full"
                  >
                    +{expertise.skills.length - 3} more
                  </Badge>
                )}
              </HStack>
            </VStack>
          </Flex>
        </ModalHeader>
        <ModalCloseButton 
          size="lg" 
          color={useColorModeValue("gray.600", "gray.400")}
          bg={useColorModeValue("white", "gray.700")}
          borderRadius="full"
          boxShadow="md"
          _hover={{
            bg: useColorModeValue("gray.100", "gray.600"),
            transform: "scale(1.05)"
          }}
          top={6}
          right={6}
          zIndex="2"
        />
        
        <ModalBody p={6}>
          <VStack spacing={6} align="stretch">
            {/* Detailed description */}
            <Box>
              <Heading size="sm" mb={2} color={useColorModeValue("gray.700", "gray.300")}>
                Overview
              </Heading>
              <Text color={useColorModeValue("gray.600", "gray.400")}>
                {expertise.detailedDescription}
              </Text>
            </Box>
            
            {/* Key achievements */}
            <Box>
              <Heading size="sm" mb={2} color={useColorModeValue("gray.700", "gray.300")}>
                Key Achievements
              </Heading>
              <List spacing={2}>
                {expertise.keyAchievements.map((achievement, idx) => (
                  <ListItem key={idx} display="flex">
                    <ListIcon 
                      as={BiCheck} 
                      color={accentColor} 
                      boxSize={5} 
                      mt="2px"
                    />
                    <Text color={useColorModeValue("gray.600", "gray.400")}>
                      {achievement}
                    </Text>
                  </ListItem>
                ))}
              </List>
            </Box>
            
            {/* Tools and technologies */}
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              <Box>
                <Heading size="sm" mb={2} color={useColorModeValue("gray.700", "gray.300")}>
                  Tools & Technologies
                </Heading>
                <Flex flexWrap="wrap" gap={2}>
                  {expertise.tools.map((tool, idx) => (
                    <Badge
                      key={idx}
                      colorScheme={accentColor.split('.')[0]}
                      variant="subtle"
                      fontSize="xs"
                      py={1}
                      px={2}
                      borderRadius="md"
                    >
                      {tool}
                    </Badge>
                  ))}
                </Flex>
              </Box>
              
              <Box>
                <Heading size="sm" mb={2} color={useColorModeValue("gray.700", "gray.300")}>
                  Methodologies
                </Heading>
                <Flex flexWrap="wrap" gap={2}>
                  {expertise.methodologies.map((method, idx) => (
                    <Badge
                      key={idx}
                      colorScheme="gray"
                      variant="subtle"
                      fontSize="xs"
                      py={1}
                      px={2}
                      borderRadius="md"
                    >
                      {method}
                    </Badge>
                  ))}
                </Flex>
              </Box>
            </SimpleGrid>
          </VStack>
        </ModalBody>
        
        <ModalFooter
          borderTopWidth="1px"
          borderColor={modalBorder}
          bg={useColorModeValue("gray.50", "gray.800")}
        >
          <Button
            as={RouterLink}
            to="/about#skills"
            colorScheme={accentColor.split('.')[0]}
            rightIcon={<BiLinkExternal />}
            mr={3}
            _hover={{
              transform: 'translateY(-2px)',
              boxShadow: 'md'
            }}
            transition="all 0.2s"
          >
            Learn More
          </Button>
          <Button 
            variant="ghost" 
            onClick={onClose}
            _hover={{
              bg: useColorModeValue("gray.200", "gray.700")
            }}
          >
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

// Expertise card component with glassmorphic design
const ExpertiseCard = ({ expertise, onClick }) => {
  const bgColor = useColorModeValue('rgba(255, 255, 255, 0.7)', 'rgba(26, 32, 44, 0.7)');
  const borderColor = useColorModeValue('rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.1)');
  const cardShadow = useColorModeValue(
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)'
  );
  
  const iconBgColor = useColorModeValue('white', 'gray.800');
  const iconBorderColor = useColorModeValue('gray.100', 'gray.700');
  
  return (
    <MotionBox
      bg={bgColor}
      backdropFilter="blur(10px)"
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="xl"
      boxShadow={cardShadow}
      overflow="hidden"
      transition="all 0.3s"
      height="100%"
      position="relative"
      whileHover={{ 
        y: -5,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(expertise)}
      cursor="pointer"
      role="group"
      tabIndex={0}
      aria-label={`Learn more about ${expertise.title}`}
    >
      {/* Decorative element */}
      <Box
        position="absolute"
        top="-20px"
        right="-20px"
        width="100px"
        height="100px"
        borderRadius="full"
        bg={expertise.icon_color}
        opacity="0.1"
        filter="blur(30px)"
      />
      
      <VStack spacing={0} height="100%">
        {/* Icon section */}
        <Flex
          w="full"
          h="120px"
          align="center"
          justify="center"
          position="relative"
          overflow="hidden"
          bg={useColorModeValue(`${expertise.icon_color.split('.')[0]}.50`, `${expertise.icon_color.split('.')[0]}.900`)}
          borderBottomWidth="1px"
          borderColor={borderColor}
        >
          <Box
            position="absolute"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            opacity={0.1}
          >
            <Icon 
              as={expertise.secondaryIcon} 
              boxSize={32} 
              color={expertise.icon_color}
            />
          </Box>
          
          <Flex
            bg={iconBgColor}
            w="70px"
            h="70px"
            borderRadius="lg"
            align="center"
            justify="center"
            boxShadow="md"
            borderWidth="1px"
            borderColor={iconBorderColor}
            position="relative"
            zIndex="1"
          >
            <Icon
              as={expertise.icon}
              boxSize={8}
              color={expertise.icon_color}
            />
          </Flex>
        </Flex>
        
        {/* Content section */}
        <VStack 
          spacing={3} 
          p={5}
          align="start"
          flex="1"
          w="full"
        >
          <Heading 
            size="md" 
            fontWeight="bold"
            color={useColorModeValue("gray.800", "white")}
          >
            {expertise.title}
          </Heading>
          
          <Text 
            fontSize="sm" 
            color={useColorModeValue("gray.600", "gray.300")}
            noOfLines={3}
          >
            {expertise.description}
          </Text>
          
          <Flex mt="auto" pt={2} w="full" justify="space-between" align="center">
            <Flex flexWrap="wrap" gap={1}>
              {expertise.skills.slice(0, 2).map((skill, idx) => (
                <Badge
                  key={idx}
                  colorScheme={expertise.icon_color.split('.')[0]}
                  variant="subtle"
                  fontSize="xs"
                >
                  {skill}
                </Badge>
              ))}
              {expertise.skills.length > 2 && (
                <Badge
                  colorScheme="gray"
                  variant="subtle"
                  fontSize="xs"
                >
                  +{expertise.skills.length - 2}
                </Badge>
              )}
            </Flex>
            
            <Tooltip label="View details" placement="top">
              <Button
                variant="ghost"
                size="sm"
                color={expertise.icon_color}
                rightIcon={<FaArrowRight />}
                _hover={{
                  bg: useColorModeValue(`${expertise.icon_color.split('.')[0]}.50`, `${expertise.icon_color.split('.')[0]}.900`),
                  transform: 'translateX(2px)'
                }}
                aria-label={`Learn more about ${expertise.title}`}
              >
                Details
              </Button>
            </Tooltip>
          </Flex>
        </VStack>
      </VStack>
    </MotionBox>
  );
};

const Expertise = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedExpertise, setSelectedExpertise] = useState(null);
  
  // Handle card click to open modal
  const handleExpertiseClick = (expertise) => {
    setSelectedExpertise(expertise);
    onOpen();
  };
  
  // Responsive column count
  const columns = useBreakpointValue({ base: 1, md: 2, lg: 3 });
  
  // Glassmorphic styles
  const sectionBg = useColorModeValue('rgba(255, 255, 255, 0.7)', 'rgba(26, 32, 44, 0.7)');
  const sectionBorder = useColorModeValue('rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.1)');
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(255, 255, 255, 0.1)"
  );
  // const accentGradient = useColorModeValue(
  //   "linear(to-r, blue.600, purple.700, red.600)",
  //   "linear(to-r, blue.400, purple.500, red.400)"
  // );
  const accentGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
  );
  const sectionShadow = useColorModeValue(
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)'
  );
  
  return (
    <Box 
      bg={sectionBg}
      backdropFilter="blur(10px)"
      borderWidth="1px"
      borderColor={sectionBorder}
      borderRadius="xl"
      boxShadow={sectionShadow}
      w="100%"
      position="relative"
      overflow="hidden"
    >
      {/* Decorative elements */}
      <Box
        position="absolute"
        top="-100px"
        right="-50px"
        width="200px"
        height="200px"
        borderRadius="full"
        bg="blue.500"
        opacity="0.1"
        filter="blur(70px)"
        zIndex="0"
      />
      
      <Box
        position="absolute"
        bottom="-80px"
        left="-30px"
        width="180px"
        height="180px"
        borderRadius="full"
        bg="purple.500"
        opacity="0.1"
        filter="blur(60px)"
        zIndex="0"
      />
      
      <Box  position="relative" zIndex="1">
        <VStack spacing={8} py={10} px={8} align="stretch">
          {/* Section header */}
          <Box
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            as={MotionBox}
          >
            <VStack spacing={2} align="center" mb={6}>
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
                Areas of Expertise
              </Text>
              
              <Heading  
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="700"
                textAlign="center" 
                color={useColorModeValue('gray.800', 'white')}
                bgGradient={accentGradient} // "linear(to-r, blue.400, purple.500)"
                bgClip="text"
                as={MotionHeading}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Core Offerings
              </Heading>
              
              <Text
                textAlign="center"
                maxW="2xl"
                color={useColorModeValue('gray.600', 'gray.400')}
                fontSize="md"
                mt={2}
                as={MotionText}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Leveraging my diverse skill set to deliver comprehensive solutions across software development, 
                network engineering, and business strategy.
              </Text>
            </VStack>
          </Box>
          
          {/* Expertise cards grid */}
          <SimpleGrid 
            columns={columns} 
            spacing={6} 
            w="100%"
            px={{ base: 4, md: 8 }}
          >
            {expertiseList.map((expertise, index) => (
              <Box
                key={expertise.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                as={MotionBox}
              >
                <ExpertiseCard 
                  expertise={expertise} 
                  onClick={handleExpertiseClick}
                />
              </Box>
            ))}
          </SimpleGrid>
        </VStack>
        {/* Call to action */}
        {/* <Box
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          textAlign="center"
          mt={4}
          as={MotionBox}
          p={6}
          borderTopWidth="1px"
          borderColor={glassBorder}
          bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
        >
          <Button
            as={RouterLink}
            to="/about#skills"
            variant="outline"
            colorScheme="blue"
            size="lg"
            rightIcon={<FaArrowRight />}
            borderRadius="full"
            px={8}
            _hover={{
              transform: 'translateY(-2px)',
              boxShadow: 'md',
              bg: useColorModeValue('blue.50', 'blue.900')
            }}
            transition="all 0.2s"
          >
            Explore My Full Skill Set
          </Button>
        </Box> */}
        {/* Testimonial or success metrics section */}
        <MotionBox
          mt={2}
          bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
          backdropFilter="blur(10px)"
          borderTopWidth="1px"
          borderTopColor={glassBorder}
          overflow="hidden"
          boxShadow="md"
          position="relative"
          p={6}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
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
                learn more
              </Text>
              <Heading
                fontSize="xl"
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Explore my skillset in depth
              </Heading>
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.400")}
              >
                See how these services complement my skills to achieve success
              </Text>
            </VStack>
            
            <Button
              as={RouterLink}
              to="/about#skills"
              rightIcon={<FaArrowRight />}
              variant="outline"
              size="sm"
              borderRadius="md"
              borderColor={useColorModeValue("blue.400", "blue.300")}
              color={useColorModeValue("blue.600", "blue.300")}
              _hover={{
              bg: useColorModeValue("blue.50", "rgba(66, 153, 225, 0.1)"),
              transform: 'translateY(-2px)',
              }}
            >
              View My Skills
            </Button>
          </Flex>
        </MotionBox>
      </Box>
      
      {/* Expertise detail modal */}
      <ExpertiseDetailModal 
        isOpen={isOpen} 
        onClose={onClose} 
        expertise={selectedExpertise}
      />
    </Box>
  );
};

export default Expertise;