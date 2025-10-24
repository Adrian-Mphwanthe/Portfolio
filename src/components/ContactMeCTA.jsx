import {
  Box,
  Text,
  Button,
  Icon,
  VStack,
  HStack,
  Flex,
  Heading,
  useColorModeValue,
  Container,
  Circle,
  Divider,
  Badge,
  Tooltip,
  chakra
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  MdAddLink, 
  MdOutlineEmail, 
  MdArrowForward, 
  MdOutlineChat, 
  MdOutlineContactPage 
} from 'react-icons/md';
import { 
  FaLinkedin, 
  FaGithub, 
  FaTwitter, 
  FaDiscord, 
  FaRegHandshake 
} from 'react-icons/fa';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionCircle = motion(Circle);
const MotionBadge = motion(Badge);

// Social media links
const socialLinks = [
  { 
    name: 'LinkedIn', 
    icon: FaLinkedin, 
    href: 'https://linkedin.com', 
    color: 'linkedin',
    label: 'Connect professionally'
  },
  { 
    name: 'GitHub', 
    icon: FaGithub, 
    href: 'https://github.com', 
    color: 'gray',
    label: 'View code repositories'
  },
  { 
    name: 'Twitter', 
    icon: FaTwitter, 
    href: 'https://twitter.com', 
    color: 'twitter',
    label: 'Follow for updates'
  },
  { 
    name: 'Discord', 
    icon: FaDiscord, 
    href: 'https://discord.com', 
    color: 'purple',
    label: 'Join my community'
  }
];

export const ContactMeCTA = () => {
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
  const buttonGradient = useColorModeValue(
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
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="lg"
        position="relative"
        w="100%"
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
        
        <Flex 
          direction={{ base: "column", md: "row" }}
          position="relative"
          zIndex="1"
        >
          {/* Left section */}
          <MotionBox
            flex="1"
            p={{ base: 6, md: 8 }}
            variants={itemVariants}
          >
            <VStack 
              align={{ base: "center", md: "flex-start" }}
              spacing={4}
              maxW="xl"
            >
              <MotionBadge
                colorScheme="purple"
                variant="subtle"
                px={3}
                py={1}
                borderRadius="full"
                textTransform="uppercase"
                letterSpacing="wider"
                fontSize="xs"
                variants={itemVariants}
              >
                Let's Collaborate
              </MotionBadge>
              
              <MotionHeading
                as="h2"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
                textAlign={{ base: "center", md: "left" }}
              >
                Ready to Transform Your Ideas into Reality?
              </MotionHeading>
              
              <MotionText
                fontSize={{ base: "md", md: "lg" }}
                color={useColorModeValue("gray.600", "gray.300")}
                variants={itemVariants}
                textAlign={{ base: "center", md: "left" }}
              >
                Whether you need a cutting-edge software solution, technical consultation, or strategic business guidance, 
                I'm here to help you achieve your goals.
              </MotionText>
              
              <MotionBox
                variants={itemVariants}
                w="full"
                mt={2}
              >
                <HStack spacing={4} justify={{ base: "center", md: "flex-start" }}>
                  <MotionCircle
                    size="40px"
                    bg={useColorModeValue("green.50", "green.900")}
                    color={useColorModeValue("green.500", "green.300")}
                    variants={circleVariants}
                    animate={pulseAnimation}
                  >
                    <Icon as={FaRegHandshake} boxSize={5} />
                  </MotionCircle>
                  
                  <VStack align="start" spacing={0}>
                    <Text
                      fontWeight="medium"
                      color={useColorModeValue("gray.700", "gray.200")}
                    >
                      Available for New Projects
                    </Text>
                    <Text
                      fontSize="sm"
                      color={useColorModeValue("gray.500", "gray.400")}
                    >
                      Currently accepting new clients and collaborations
                    </Text>
                  </VStack>
                </HStack>
              </MotionBox>
              
              <MotionBox
                variants={itemVariants}
                mt={4}
                w="full"
              >
                <Flex 
                  direction={{ base: "column", sm: "row" }}
                  gap={4}
                  justify={{ base: "center", md: "flex-start" }}
                  align="center"
                  w="full"
                >
                  <Button
                    as={RouterLink}
                    to="/contact"
                    size="lg"
                    rightIcon={<Icon as={MdArrowForward} boxSize={5} />}
                    bgGradient={buttonGradient}
                    colorScheme='blue'
                    _hover={{
                      bgGradient: buttonGradient,
                      opacity: 0.9,
                      transform: 'translateY(-2px)',
                      boxShadow: 'lg'
                    }}
                    borderRadius="full"
                    px={8}
                    fontSize="md"
                    fontWeight="bold"
                    boxShadow="md"
                  >
                    Get in Touch
                  </Button>
                  
                  <Button
                    as={RouterLink}
                    to="/projects"
                    size="lg"
                    leftIcon={<Icon as={MdOutlineContactPage} boxSize={5} />}
                    variant="outline"
                    borderWidth="2px"
                    borderColor={useColorModeValue("blue.400", "blue.500")}
                    color={useColorModeValue("blue.600", "blue.300")}
                    _hover={{
                      bg: useColorModeValue("blue.50", "rgba(66, 153, 225, 0.1)"),
                      transform: 'translateY(-2px)',
                      boxShadow: 'md'
                    }}
                    borderRadius="full"
                    px={6}
                  >
                    View My Work
                  </Button>
                </Flex>
              </MotionBox>
            </VStack>
          </MotionBox>
          
          {/* Right section */}
          <MotionBox
            bg={cardBg}
            backdropFilter="blur(10px)"
            p={{ base: 6, md: 8 }}
            borderLeftWidth={{ base: 0, md: "1px" }}
            borderTopWidth={{ base: "1px", md: 0 }}
            borderColor={glassBorder}
            width={{ base: "full", md: "40%" }}
            variants={itemVariants}
          >
            <VStack spacing={6} align="stretch">
              <MotionHeading
                as="h3"
                size="md"
                color={useColorModeValue("gray.700", "gray.200")}
                variants={itemVariants}
                textAlign="center"
              >
                Connect With Me
              </MotionHeading>
              
              <MotionBox variants={itemVariants}>
                <HStack
                  bg={useColorModeValue("blue.50", "blue.900")}
                  color={useColorModeValue("blue.600", "blue.200")}
                  p={3}
                  borderRadius="lg"
                  spacing={3}
                  boxShadow={'sm'}
                >
                  <Icon as={MdOutlineEmail} boxSize={6} />
                  <Text fontWeight="medium">adrian@gmail.com</Text>
                </HStack>
              </MotionBox>
              
              <MotionBox variants={itemVariants}>
                <HStack
                  bg={useColorModeValue("purple.50", "purple.900")}
                  color={useColorModeValue("purple.600", "purple.300")}
                  p={3}
                  borderRadius="lg"
                  spacing={3}
                >
                  <Icon as={MdOutlineChat} boxSize={6} />
                  <Text fontWeight="medium">Schedule a consultation</Text>
                </HStack>
              </MotionBox>
              
              <Divider />
              
              <MotionText
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.300")}
                textAlign="center"
                variants={itemVariants}
              >
                Or connect with me on social media:
              </MotionText>
              
              <Flex justify="center" wrap="wrap" gap={3}>
                {socialLinks.map((link, index) => (
                  <Tooltip 
                    key={index} 
                    label={link.label} 
                    placement="top"
                    hasArrow
                  >
                    <MotionBox
                      custom={index}
                      variants={socialVariants}
                    >
                      <Circle
                        as="a"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="50px"
                        bg={useColorModeValue(`${link.color}.50`, `${link.color}.900`)}
                        color={useColorModeValue(`${link.color}.500`, `${link.color}.300`)}
                        borderWidth="1px"
                        borderColor={useColorModeValue(`${link.color}.100`, `${link.color}.700`)}
                        boxShadow="sm"
                        transition="all 0.3s"
                        _hover={{
                          transform: 'translateY(-3px)',
                          boxShadow: 'md',
                          bg: useColorModeValue(`${link.color}.100`, `${link.color}.800`)
                        }}
                      >
                        <Icon as={link.icon} boxSize={6} />
                      </Circle>
                    </MotionBox>
                  </Tooltip>
                ))}
              </Flex>
              
              <MotionText
                fontSize="xs"
                fontStyle="italic"
                color={useColorModeValue("gray.500", "gray.400")}
                textAlign="center"
                mt={2}
                variants={itemVariants}
              >
                I typically respond within 24 hours
              </MotionText>
              </VStack>
          </MotionBox>
        </Flex>
        
        {/* Bottom section */}
        <MotionBox
          bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
          p={6}
          borderTopWidth="1px"
          borderColor={glassBorder}
          position="relative"
          zIndex="1"
          variants={itemVariants}
        >
          <Flex 
            direction={{ base: "column", md: "row" }} 
            justify="space-between"
            align="center"
            gap={4}
          >
            <HStack spacing={4}>
              <Icon 
                as={MdAddLink} 
                boxSize={5} 
                color={useColorModeValue("blue.500", "blue.300")} 
              />
              <Text 
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Looking for a technology partner?
              </Text>
            </HStack>
            
            <Flex flexWrap="wrap" gap={2} mt={2}>
              <Badge 
                colorScheme="green" 
                variant="subtle" 
                px={2} 
                py={1}
                borderRadius="full"
              >
                Software Development
              </Badge>
              <Badge 
                colorScheme="purple" 
                variant="subtle" 
                px={2} 
                py={1}
                borderRadius="full"
              >
                Technical Consulting
              </Badge>
              <Badge 
                colorScheme="blue" 
                variant="subtle" 
                px={2} 
                py={1}
                borderRadius="full"
              >
                Business Strategy
              </Badge>
            </Flex>
          </Flex>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ContactMeCTA;