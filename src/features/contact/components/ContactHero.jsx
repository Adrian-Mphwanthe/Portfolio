import { 
  Box, 
  HStack, 
  Heading, 
  Text, 
  VStack, 
  useColorModeValue,
  Container,
  Flex,
  Icon,
  Badge,
  Circle,
  SimpleGrid,
  Divider,
  Button
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { 
  MdEmail, 
  MdLocationOn, 
  MdAccessTime, 
  MdOutlineContactPage,
  MdArrowForward
} from 'react-icons/md';
import { 
  FaLinkedin, 
  FaGithub, 
  FaTwitter, 
  FaDiscord,
  FaCode,
  FaLaptopCode,
  FaNetworkWired
} from 'react-icons/fa';

import BreadcrumbNav from '../../../components/Breadcrumb';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);
const MotionCircle = motion(Circle);

// Contact methods data
const contactMethods = [
  {
    icon: MdEmail,
    title: 'Email',
    value: 'adrian@gmail.com',
    description: 'Send me an email anytime',
    color: 'blue'
  },
  {
    icon: MdLocationOn,
    title: 'Location',
    value: 'Lilongwe, Malawi',
    description: 'Central Africa',
    color: 'green'
  },
  {
    icon: MdAccessTime,
    title: 'Response Time',
    value: 'Within 24 hours',
    description: 'I aim to respond quickly',
    color: 'purple'
  }
];

// Social media links
const socialLinks = [
  { name: 'LinkedIn', icon: FaLinkedin, color: 'linkedin' },
  { name: 'GitHub', icon: FaGithub, color: 'gray' },
  { name: 'Twitter', icon: FaTwitter, color: 'twitter' },
  { name: 'Discord', icon: FaDiscord, color: 'purple' }
];

// Professional areas
const professionalAreas = [
  { name: "Software Development", icon: FaCode, color: "blue" },
  { name: "System Architecture", icon: FaLaptopCode, color: "purple" },
  { name: "Network Solutions", icon: FaNetworkWired, color: "green" }
];

const ContactHero = ({ breadcrumbItems, pageTitle }) => {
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
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.85)", 
    "rgba(45, 55, 72, 0.85)"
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
  
  const circleVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 10 
      }
    }
  };
  
  const socialVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.1 + 0.2,
        duration: 0.4
      }
    })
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
    <Box w="100%" >
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Breadcrumb */}
        <MotionBox variants={itemVariants} mb={6}>
          <BreadcrumbNav 
            items={breadcrumbItems} 
            pageName={pageTitle} 
          />
        </MotionBox>
        
        {/* Main content */}
        <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="lg"
          position="relative"
          variants={itemVariants}
        >
          {/* Decorative elements */}
          <Box
            position="absolute"
            top="-80px"
            right="-80px"
            width="250px"
            height="250px"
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
            width="200px"
            height="200px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(50px)"
            zIndex="0"
          />
          
          {/* Hero header section */}
          <MotionBox
            p={{ base: 6, md: 8 }}
            position="relative"
            zIndex="1"
            textAlign="center"
            variants={itemVariants}
          >
            <VStack spacing={4} maxW="2xl" mx="auto">
              {/* <MotionBadge
                colorScheme="blue"
                variant="subtle"
                px={3}
                py={1}
                borderRadius="full"
                textTransform="uppercase"
                letterSpacing="wider"
                fontSize="xs"
                variants={itemVariants}
              >
                Let's Connect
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
                Let's Connect
              </Text>
              
              <MotionHeading
                as="h1"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="bold"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Get in Touch
              </MotionHeading>
              
              <MotionText
                fontSize={{ base: "md", md: "lg" }}
                color={useColorModeValue("gray.600", "gray.300")}
                variants={itemVariants}
                maxW="xl"
              >
                Have a question or want to work together? I'd love to hear from you. 
                Reach out to me using the form below or through my contact information.
              </MotionText>
              
              {/* Availability status */}
              <MotionFlex
                justify="center"
                align="center"
                mt={2}
                variants={itemVariants}
              >
                <HStack
                  bg={useColorModeValue("green.50", "green.900")}
                  color={useColorModeValue("green.600", "green.200")}
                  px={4}
                  py={2}
                  borderRadius="full"
                  boxShadow="sm"
                  borderWidth="1px"
                  borderColor={useColorModeValue("green.100", "green.700")}
                >
                  <MotionCircle
                    size="10px"
                    bg={useColorModeValue("green.500", "green.400")}
                    variants={circleVariants}
                    animate={pulseAnimation}
                  />
                  <Text 
                    fontSize="sm" 
                    fontWeight="medium"
                  >
                    Available for New Projects
                  </Text>
                </HStack>
              </MotionFlex>
            </VStack>
          </MotionBox>
          
          <Divider borderColor={glassBorder} />
          
          {/* Contact methods grid */}
          <MotionBox
            p={{ base: 6, md: 8 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <SimpleGrid 
              columns={{ base: 1, md: 3 }} 
              spacing={6}
              maxW="4xl"
              mx="auto"
            >
              {contactMethods.map((method, index) => (
                <MotionBox
                  key={index}
                  bg={cardBg}
                  backdropFilter="blur(10px)"
                  borderRadius="lg"
                  borderWidth="1px"
                  borderColor={glassBorder}
                  p={5}
                  boxShadow="md"
                  transition="all 0.3s"
                  _hover={{
                    transform: 'translateY(-5px)',
                    boxShadow: 'lg',
                    borderColor: useColorModeValue(`${method.color}.200`, `${method.color}.500`)
                  }}
                  variants={itemVariants}
                  custom={index}
                >
                  <VStack align="start" spacing={3}>
                    <Circle
                      size="40px"
                      bg={useColorModeValue(`${method.color}.50`, `${method.color}.900`)}
                      color={useColorModeValue(`${method.color}.500`, `${method.color}.300`)}
                    >
                      <Icon as={method.icon} boxSize={5} />
                    </Circle>
                    
                    <Box>
                      <Text
                        fontSize="sm"
                        fontWeight="medium"
                        color={useColorModeValue("gray.500", "gray.400")}
                      >
                        {method.title}
                      </Text>
                      <Text
                        fontSize="md"
                        fontWeight="bold"
                        color={useColorModeValue("gray.700", "gray.200")}
                      >
                        {method.value}
                      </Text>
                      <Text
                        fontSize="xs"
                        color={useColorModeValue("gray.500", "gray.400")}
                        mt={1}
                      >
                        {method.description}
                      </Text>
                    </Box>
                  </VStack>
                </MotionBox>
              ))}
            </SimpleGrid>
          </MotionBox>
          
          {/* Social media section */}
          <MotionBox
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            p={6}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <VStack spacing={4}>
              <Text
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.600", "gray.300")}
                textAlign="center"
              >
                Connect with me on social media
              </Text>
              
              <Flex justify="center" wrap="wrap" gap={4}>
                {socialLinks.map((link, index) => (
                  <MotionCircle
                    key={index}
                    size="50px"
                    bg={useColorModeValue(`${link.color}.50`, `${link.color}.900`)}
                    color={useColorModeValue(`${link.color}.500`, `${link.color}.300`)}
                    cursor="pointer"
                    boxShadow="sm"
                    borderWidth="1px"
                    borderColor={useColorModeValue(`${link.color}.100`, `${link.color}.700`)}
                    transition="all 0.3s"
                    _hover={{
                      transform: 'translateY(-3px)',
                      boxShadow: 'md',
                      bg: useColorModeValue(`${link.color}.100`, `${link.color}.800`)
                    }}
                    custom={index}
                    variants={socialVariants}
                  >
                    <Icon as={link.icon} boxSize={5} />
                  </MotionCircle>
                ))}
              </Flex>
              
              <Divider maxW="xs" mx="auto" my={2} />
              
              <HStack spacing={3} justify="center" wrap="wrap">
                {professionalAreas.map((area, index) => (
                  <MotionBadge
                    key={index}
                    display="flex"
                    alignItems="center"
                    px={3}
                    py={2}
                    borderRadius="full"
                    bg={useColorModeValue(`${area.color}.50`, `${area.color}.900`)}
                    color={useColorModeValue(`${area.color}.600`, `${area.color}.200`)}
                    fontWeight="medium"
                    boxShadow="sm"
                    borderWidth="1px"
                    borderColor={useColorModeValue(`${area.color}.100`, `${area.color}.700`)}
                    variants={itemVariants}
                    custom={index}
                  >
                    <Icon as={area.icon} mr={2} boxSize={3} />
                    {area.name}
                  </MotionBadge>
                ))}
              </HStack>
              
              <Button
                rightIcon={<MdArrowForward />}
                bgGradient={accentGradient}
                size="md"
                fontWeight="bold"
                px={6}
                colorScheme="blue"
                borderRadius="full"
                boxShadow="md"
                _hover={{
                  bgGradient: accentGradient,
                  opacity: 0.9,
                  transform: 'translateY(-2px)',
                  boxShadow: 'lg'
                }}
                mt={3}
                variants={itemVariants}
              >
                View My Portfolio
              </Button>
            </VStack>
          </MotionBox>
          
          {/* Bottom section - Commitment message */}
          <MotionBox
            bg={cardBg}
            p={6}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
            textAlign="center"
          >
            <HStack spacing={4} justify="center">
              <Icon 
                as={MdOutlineContactPage} 
                boxSize={6} 
                color={useColorModeValue("blue.500", "blue.300")} 
              />
              <Text 
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.200")}
              >
                I value every message and look forward to collaborating with you.
              </Text>
            </HStack>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ContactHero;