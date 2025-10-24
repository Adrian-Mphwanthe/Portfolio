import React, { useEffect } from 'react';
import {
  Box,
  Flex,
  Text,
  Image,
  Stack,
  VStack,
  HStack,
  Button,
  Center,
  useColorModeValue,
  Icon,
  IconButton,
  Heading,
  Badge,
  Divider,
  Container,
  keyframes,
  useBreakpointValue,
  Tooltip,
  SlideFade,
  ScaleFade
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaLinkedin, 
  FaGithub, 
  FaTwitter, 
  FaInstagram, 
  FaFacebook, 
  FaCode, 
  FaLaptopCode, 
  FaServer,
  FaArrowDown
} from 'react-icons/fa';
import { 
  FiMapPin, 
  FiExternalLink, 
  FiArrowRight, 
  FiDownload,
  FiMail
} from 'react-icons/fi';
import { 
  MdChevronRight, 
  MdCircle, 
  MdRemoveRedEye, 
  MdOutlineBusinessCenter, 
  MdOutlineLightbulb,
  MdArrowOutward,
  MdOutlineWeb,
  MdOutlineDevices,
  MdOutlineCloud
} from 'react-icons/md';
import Headshot from '../../../assets/HEADSHOT.png';

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionButton = motion(Button);
const MotionIconButton = motion(IconButton);
const MotionImage = motion(Image);

// Enhanced pulse animation for the availability indicator
const pulse = keyframes`
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
`;

// Floating animation for decorative elements
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

// Skill badges with icons - expanded and refined
const skills = [
  { name: 'Full-Stack Development', icon: FaCode, color: 'blue', description: 'Building end-to-end web applications with modern frameworks' },
  { name: 'Network Engineering', icon: FaServer, color: 'purple', description: 'Designing and implementing secure, scalable network infrastructure' },
  { name: 'Entrepreneurship', icon: MdOutlineBusinessCenter, color: 'green', description: 'Turning innovative ideas into successful business ventures' },
  { name: 'UI/UX Design', icon: MdOutlineDevices, color: 'pink', description: 'Creating intuitive and engaging user experiences' },
  { name: 'Cloud Architecture', icon: MdOutlineCloud, color: 'cyan', description: 'Developing scalable cloud-based solutions' },
  { name: 'Web Performance', icon: MdOutlineWeb, color: 'orange', description: 'Optimizing applications for speed and efficiency' }
];

// Enhanced social links with hover effects and tooltips
const socialLinks = [
  { 
    icon: FaGithub, 
    href: 'https://github.com', 
    label: 'GitHub', 
    color: 'gray.800',
    hoverBg: 'gray.100',
    darkColor: 'gray.200',
    darkHoverBg: 'gray.700',
    tooltip: 'Check out my code repositories'
  },
  { 
    icon: FaLinkedin, 
    href: 'https://linkedin.com', 
    label: 'LinkedIn', 
    color: 'blue.500',
    hoverBg: 'blue.50',
    darkColor: 'blue.300',
    darkHoverBg: 'blue.900',
    tooltip: 'Connect with me professionally'
  },
  { 
    icon: FaTwitter, 
    href: 'https://twitter.com', 
    label: 'Twitter', 
    color: 'blue.400',
    hoverBg: 'blue.50',
    darkColor: 'blue.300',
    darkHoverBg: 'blue.900',
    tooltip: 'Follow me for tech insights'
  },
  { 
    icon: FiMail, 
    href: 'mailto:contact@example.com', 
    label: 'Email', 
    color: 'red.500',
    hoverBg: 'red.50',
    darkColor: 'red.300',
    darkHoverBg: 'red.900',
    tooltip: 'Send me an email directly'
  }
];

// Availability status component with enhanced animation
const AvailabilityStatus = () => {
  const pulseAnimation = `${pulse} 2s infinite`;
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  useEffect(() => {
    if (inView) {
      controls.start({ 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.5, delay: 0.3 }
      });
    }
  }, [controls, inView]);
  
  return (
    <MotionBox
      ref={ref}
      initial={{ opacity: 0, y: -20 }}
      animate={controls}
    >
      <HStack
        bg={useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)")}
        backdropFilter="blur(10px)"
        borderRadius="full"
        py={2}
        pl={2}
        pr={{ base: 2, md: 6 }}
        boxShadow="sm"
        borderWidth="1px"
        borderColor={useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(255, 255, 255, 0.1)")}
        transition="all 0.3s ease"
        _hover={{
          boxShadow: "md",
          transform: "translateY(-2px)",
          bg: useColorModeValue("rgba(255, 255, 255, 0.9)", "rgba(26, 32, 44, 0.9)")
        }}
      >
        <Box
          w={3}
          h={3}
          borderRadius="full"
          bg={useColorModeValue("green.400", "green.300")}
          animation={pulseAnimation}
          ml={{ base: 0, md: 1}}
        />
        <Text 
          fontSize="xs" 
          fontWeight="600"
          color={useColorModeValue("green.600", "green.300")}
          textTransform="uppercase"
          letterSpacing="wider"
          display={{ base: "none", md: "flex"}}
        >
          Available for Projects
        </Text>
      </HStack> 
    </MotionBox>
  );
};





// Main Hero component
const Hero = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Glassmorphic styles
  const glassBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(26, 32, 44, 0.8)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(255, 255, 255, 0.1)"
  );
  const glassHighlight = useColorModeValue(
    "rgba(255, 255, 255, 0.9)", 
    "rgba(255, 255, 255, 0.05)"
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
        delayChildren: 0.2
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
      w="100%" 
      overflow={"hidden"} 
      borderRadius={"2xl"} 
      position="relative" 
      minH={{ base: "auto", md: "100vh" }} 
      display="flex" 
      alignItems="center"
    >
      {/* Background decorative elements */}
      <Box
        position="absolute"
        top="-100px"
        right="-100px"
        width="300px"
        height="300px"
        borderRadius="full"
        bg="blue.400"
        opacity="0.2"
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
        opacity="0.2"
        filter="blur(60px)"
        zIndex="0"
      />
      
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        bg={glassBg}
        backdropFilter="blur(20px)"
        borderRadius="2xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="xl"
        position="relative"
        w="100%"
        zIndex="1"
      >
        {/* Top section with location and availability */}
        <MotionFlex 
          justifyContent="space-between" 
          alignItems="center"
          py={4}
          px={6}
          borderBottomWidth="1px"
          borderColor={glassBorder}
          position="relative"
          zIndex="1"
          variants={itemVariants}
        >
          <VStack 
            align="flex-start" 
            spacing={1}
          >
            <Text 
              fontSize="xs" 
              fontWeight="500"
              color={useColorModeValue("gray.600", "gray.400")}
              letterSpacing="wide"
              textTransform="uppercase"
            >
              CURRENT LOCATION
            </Text>
            <HStack spacing={2} alignItems="center">
              <Icon 
                as={FiMapPin} 
                color={useColorModeValue("gray.700", "gray.300")}
                boxSize={4}
              />
              <Text 
                fontSize="md" 
                fontWeight="600"
                color={useColorModeValue("gray.800", "gray.200")}
              >
                Lilongwe, MW
              </Text>
            </HStack>
          </VStack> 

          <AvailabilityStatus />
        </MotionFlex>

        {/* Main content */}
        <Flex 
          direction={{ base: "column", lg: "row-reverse" }}   
          p={{ base: 6, md: 8 }} 
          position="relative"
          zIndex="1"
          align="center"
          justify="space-between"
        >
          {/* Left column - Profile image */}
          <MotionBox
            flex={{ base: "1", lg: "0.4" }}
            my={{ base: 6, lg: 0 }}
            display="flex"
            justifyContent="center" 
            alignItems="center"
            position="relative"
            variants={itemVariants}
          >
            <Box 
              position="relative"
              width={{ base: "200px", md: "240px" }}
              height={{ base: "200px", md: "240px" }}
            >
              {/* Decorative rings */}
              <MotionBox
                position="absolute"
                top="-5%"
                left="-5%"
                transform="translate(-50%, -50%)"
                width="110%"
                height="110%"
                borderRadius="full"
                borderWidth="2px"
                borderColor={glassBorder}
                opacity="0.6"
                animate={{ 
                  rotate: 360,
                  transition: { 
                    duration: 30, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }
                }}
              />
              <MotionBox
                position="absolute"
                top="-10%"
                left="-10%"
                transform="translate(-50%, -50%)"
                width="120%"
                height="120%"
                borderRadius="full"
                borderWidth="1px"
                borderColor={glassBorder}
                opacity="0.4"
                animate={{ 
                  rotate: -360,
                  transition: { 
                    duration: 40, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }
                }}
              />
              
              {/* Profile image container */}
              <MotionBox 
                position="relative"
                h="100%" 
                w="100%" 
                bg={glassBg}
                backdropFilter="blur(10px)"
                borderWidth="4px"
                borderColor={glassBorder}
                borderRadius="full"
                boxShadow="2xl"
                p={2}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  transition: { 
                    duration: 0.8, 
                    delay: 0.4,
                    type: "spring",
                    stiffness: 100
                  }
                }}
                _before={{
                  content: '""',
                  position: "absolute",
                  top: "0",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  borderRadius: "full",
                  padding: "2px",
                  background: accentGradient,
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "exclude",
                  zIndex: 0
                }}
              >
                <MotionImage 
                  src={Headshot} 
                  alt="Adrian Mphwanthe Profile Image" 
                  objectFit="cover" 
                  width="100%"
                  height="100%"
                  borderRadius="full"
                  zIndex="1"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: 1,
                    transition: { duration: 0.5, delay: 0.6 }
                  }}
                />
              </MotionBox>
            </Box>
          </MotionBox>
          
          {/* Right column - Content */}
          <MotionBox
            flex={{ base: "1", lg: "0.6" }}
            pl={{ base: 0, lg: 8 }}
            variants={itemVariants}
          >
            {/* Professional titles */}
            <MotionBox
              variants={itemVariants}
              alignSelf="left"
              my={4}
            >
              <HStack
                py={0.5}
                px={2}
                fontSize="sm"
                borderLeftWidth="2px"
                borderColor={useColorModeValue('gray.500', 'gray.600')}
                borderLeftRadius="none"
                maxW="fit-content"
                spacing={2}
                textTransform={"uppercase"}
              >
                <Text 
                  fontSize={{ base: "xs", md: "sm" }}
                  fontWeight="600"
                  color={useColorModeValue('gray.700', 'gray.300')}
                >
                  Developer
                </Text>
                <Icon as={MdCircle} boxSize={1.5} color="gray.500" />
                <Text  
                  fontSize={{ base: "xs", md: "sm" }} 
                  fontWeight="600"
                  color={useColorModeValue('gray.700', 'gray.300')}
                >
                  Entrepreneur
                </Text>
                {/* <Icon as={MdCircle} boxSize={1.5} color="gray.500" />
                <Text  
                  fontSize={{ base: "xs", md: "sm" }} 
                  fontWeight="600"
                  color={useColorModeValue('gray.700', 'gray.300')}
                >
                  Tech Enthusiast
                </Text> */}
              </HStack>
            </MotionBox>

            <VStack align="flex-start" spacing={6} maxW="2xl" mx="auto">
          
              {/* Main heading */}
              <MotionHeading 
                as="h1" 
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }} 
                fontWeight="bold"
                lineHeight="1.2"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Turning Ideas into Reality
              </MotionHeading>
              
              {/* Description */}
              <MotionText 
                fontSize={{ base: "md", lg: "lg" }} 
                color={useColorModeValue("gray.700", "gray.300")}
                lineHeight="tall"
                variants={itemVariants}
              >
                Passionate software developer & entrepreneur with a knack for
                creating innovative solutions that make a difference. Specializing in
                full-stack development, network engineering, and business technology.
              </MotionText>
              
              {/* Skills */}
              <MotionBox
                w="full"
                variants={itemVariants}
              >
                <Flex flexWrap="wrap" gap={2}>
                  {skills.map((skill, index) => (
                    <Tooltip 
                      key={index}
                      label={skill.description}
                      placement="top"
                      hasArrow
                      bg={useColorModeValue(`${skill.color}.100`, `${skill.color}.900`)}
                      color={useColorModeValue(`${skill.color}.800`, `${skill.color}.200`)}
                      px={3}
                      py={2}
                      borderRadius="md"
                      fontWeight="medium"
                    >
                      <MotionBadge
                        display="flex"
                        alignItems="center"
                        px={3}
                        py={2}
                        borderRadius="full"
                        bg={useColorModeValue(`${skill.color}.50`, `${skill.color}.900`)}
                        color={useColorModeValue(`${skill.color}.600`, `${skill.color}.200`)}
                        borderWidth="1px"
                        borderColor={useColorModeValue(`${skill.color}.100`, `${skill.color}.700`)}
                        fontWeight="medium"
                        fontSize="xs"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                        whileHover={{ 
                          scale: 1.05, 
                          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                          bg: useColorModeValue(`${skill.color}.100`, `${skill.color}.800`)
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon as={skill.icon} mr={1} />
                        {skill.name}
                      </MotionBadge>
                    </Tooltip>
                  ))}
                </Flex>
              </MotionBox>
            
              {/* Social links and Call to action buttons*/}
              <MotionBox
                w="full"
                pt={4}
                variants={itemVariants}
              >
                <Divider mb={4} borderColor={glassBorder} />

                <Stack direction={{ base: "column", md: "row"}} spacing={6} justify="space-between" align={{ base: "flex-start", md: "center" }}>
                  <HStack spacing={4} mt={4}>
                    {/* Call to action buttons */}
                    <MotionButton 
                      as={RouterLink}
                      to="/projects"
                      size="lg"
                      px={6}
                      py={6}
                      rounded="md"
                      variant="solid"
                      colorScheme="blue"
                      bgGradient={accentGradient}
                      _hover={{
                        bgGradient: accentGradient,
                        opacity: 0.9,
                        transform: "translateY(-2px)",
                        boxShadow: "lg"
                      }}
                      _active={{
                        transform: "translateY(0)",
                        boxShadow: "md"
                      }}
                      leftIcon={<Icon as={MdRemoveRedEye} boxSize={5} />}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                    >
                      Explore My Work
                    </MotionButton>
                    
                    <MotionButton 
                      as={RouterLink}
                      to="/contact"
                      size="lg"
                      px={2}
                      py={3}
                      rounded="md"
                      variant="ghost"
                      color={useColorModeValue('gray.800', 'white')}
                      _hover={{
                        bg: glassHighlight,
                        transform: "translateY(-2px)",
                      }}
                      _active={{
                        transform: "translateY(0)",
                      }}
                      rightIcon={<Icon as={MdArrowOutward} boxSize={5} />}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                    >
                      Get In Touch
                    </MotionButton>
                  </HStack>
                  
                  {/* Social links */}
                  <HStack spacing={3}>
                    <AnimatePresence>
                      {socialLinks.map((link, index) => (
                        <MotionIconButton
                          key={index}
                          as="a"
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                          icon={<Icon as={link.icon} boxSize={5} />}
                          variant="ghost"
                          color={useColorModeValue(link.color, link.darkColor)}
                          borderRadius="md"
                          size="md"
                          _hover={{
                            transform: "translateY(-2px)",
                            bg: useColorModeValue(link.hoverBg, link.darkHoverBg)
                          }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ 
                            opacity: 1, 
                            y: 0,
                            transition: { duration: 0.3, delay: 1 + index * 0.1 }
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        />
                      ))}
                    </AnimatePresence>
                  </HStack>
                </Stack>
              </MotionBox>
            </VStack>
          </MotionBox>
        </Flex>
      
        {/* Bottom section - Featured info */}
        <MotionBox
          p={6}
          borderTopWidth="1px"
          borderColor={glassBorder}
          bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
          variants={itemVariants}
        >
          <Flex 
            direction={{ base: "column", md: "row" }} 
            justify="space-between"
            align={{ base: "flex-start", md: "center" }}
            gap={4}
          >
            <HStack spacing={4} flexWrap="wrap">
              <Badge 
                colorScheme="blue" 
                px={3} 
                py={1} 
                borderRadius="full" 
                textTransform="none"
                fontWeight="medium"
              >
                Open to Collaboration
              </Badge>
              <Badge 
                colorScheme="purple" 
                px={3} 
                py={1} 
                borderRadius="full" 
                textTransform="none"
                fontWeight="medium"
              >
                Remote Work
              </Badge>
              <Badge 
                colorScheme="green" 
                px={3} 
                py={1} 
                borderRadius="full" 
                textTransform="none"
                fontWeight="medium"
              >
                Consulting
              </Badge>
            </HStack>
            
            <HStack>
              <Button 
                as="a" 
                href="/resume.pdf" 
                target="_blank"
                variant="ghost" 
                size="sm" 
                rightIcon={<FiDownload />}
                color={useColorModeValue("blue.600", "blue.300")}
                _hover={{
                  bg: useColorModeValue("blue.50", "blue.900")
                }}
              >
                Download Resume
              </Button>
            </HStack>
          </Flex>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default Hero;