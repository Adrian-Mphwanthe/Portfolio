import { 
  useColorModeValue, 
  Box, 
  VStack, 
  Circle, 
  Heading, 
  Text, 
  HStack, 
  Icon, 
  Divider,
  Container,
  Flex,
  Badge,
  SimpleGrid,
  Button,
  Tooltip,
  Link
} from '@chakra-ui/react';
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaDiscord,
  FaCalendarCheck,
  FaCode,
  FaLaptopCode,
  FaNetworkWired
} from 'react-icons/fa';
import { 
  MdOutlineSchedule, 
  MdLanguage, 
  MdOutlineVerified,
  MdArrowForward
} from 'react-icons/md';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionCircle = motion(Circle);
const MotionBadge = motion(Badge);

// Contact items data
const contactItems = [
  {
    icon: FaMapMarkerAlt,
    icon_color: "purple.500",
    title: "Address",
    content: "Area 25, Lilongwe, MW",
    subtext: "Central Africa",
    link: "https://maps.google.com/?q=Lilongwe,Malawi",
    linkText: "View on Map"
  },
  {
    icon: FaPhone,
    icon_color: "green.500",
    title: "Phone",
    content: "+265 999 424 588",
    subtext: "Mon-Fri, 9am-5pm (CAT)",
    link: "tel:+265999424588",
    linkText: "Call Now"
  },
  {
    icon: FaEnvelope,
    icon_color: "red.500",
    title: "Email",
    content: "adrian@gmail.com",
    subtext: "For inquiries and collaborations",
    link: "mailto:adrian.mphwanthe@gmail.com",
    linkText: "Send Email"
  }
];

// Social media links
const socialLinks = [
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com', color: 'linkedin' },
  { name: 'GitHub', icon: FaGithub, href: 'https://github.com', color: 'gray' },
  { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com', color: 'twitter' },
  { name: 'Discord', icon: FaDiscord, href: 'https://discord.com', color: 'purple' }
];

// Availability schedule
const availabilitySchedule = [
  { day: "Monday", hours: "9:00 AM - 5:00 PM", available: true },
  { day: "Tuesday", hours: "9:00 AM - 5:00 PM", available: true },
  { day: "Wednesday", hours: "9:00 AM - 5:00 PM", available: true },
  { day: "Thursday", hours: "9:00 AM - 5:00 PM", available: true },
  { day: "Friday", hours: "9:00 AM - 3:00 PM", available: true },
  { day: "Saturday", hours: "By appointment", available: false },
  { day: "Sunday", hours: "Unavailable", available: false }
];

// Professional areas
const professionalAreas = [
  { name: "Software Development", icon: FaCode, color: "blue" },
  { name: "System Architecture", icon: FaLaptopCode, color: "purple" },
  { name: "Network Solutions", icon: FaNetworkWired, color: "green" }
];

const ContactInfo = () => {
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
    <Box w={"100%"} >
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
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
            p={{ base: 6, md: 8 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <VStack spacing={2} align="center" textAlign="center" maxW="xl" mx="auto">
              {/* <MotionBadge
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
                Connect with Me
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
                Connect with Me
              </Text>
              
              <MotionHeading
                as="h2"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Contact Information
              </MotionHeading>
              
              <MotionText
                fontSize="md"
                color={useColorModeValue("gray.600", "gray.300")}
                maxW="md"
                variants={itemVariants}
              >
                Feel free to reach out through any of these channels. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </MotionText>
            </VStack>
          </MotionBox>
          
          <Divider borderColor={glassBorder} />
          
          {/* Contact items grid */}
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
              {contactItems.map((item, index) => (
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
                    borderColor: useColorModeValue(`${item.icon_color.split('.')[0]}.200`, `${item.icon_color.split('.')[0]}.500`)
                  }}
                  variants={itemVariants}
                  custom={index}
                >
                  <VStack align="start" spacing={4}>
                    <HStack spacing={4} width="full">
                      <MotionCircle
                        size="50px"
                        bg={useColorModeValue(`${item.icon_color.split('.')[0]}.50`, `${item.icon_color.split('.')[0]}.900`)}
                        color={item.icon_color}
                        variants={circleVariants}
                        boxShadow="sm"
                        borderWidth="1px"
                        borderColor={useColorModeValue(`${item.icon_color.split('.')[0]}.100`, `${item.icon_color.split('.')[0]}.700`)}
                      >
                        <Icon as={item.icon} boxSize={5} />
                      </MotionCircle>
                      
                      <VStack align="start" spacing={0}>
                        <Text
                          fontSize="sm"
                          fontWeight="medium"
                          color={useColorModeValue("gray.500", "gray.400")}
                        >
                          {item.title}
                        </Text>
                        <Text
                          fontSize="md"
                          fontWeight="bold"
                          color={useColorModeValue("gray.700", "gray.200")}
                        >
                          {item.content}
                        </Text>
                      </VStack>
                    </HStack>
                    
                    <VStack align="start" spacing={2} pl={14} width="full">
                      <Text
                        fontSize="xs"
                        color={useColorModeValue("gray.500", "gray.400")}
                      >
                        {item.subtext}
                      </Text>
                      
                      <Link
                        href={item.link}
                        isExternal
                        fontSize="sm"
                        fontWeight="medium"
                        color={item.icon_color}
                        display="flex"
                        alignItems="center"
                        _hover={{ textDecoration: "none", opacity: 0.8 }}
                      >
                        {item.linkText}
                        <Icon as={MdArrowForward} ml={1} boxSize={3} />
                      </Link>
                    </VStack>
                  </VStack>
                </MotionBox>
              ))}
            </SimpleGrid>
          </MotionBox>
          
          {/* Social media and availability section */}
          <MotionBox
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            p={{ base: 6, md: 8 }}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
              {/* Social media links */}
              <MotionBox variants={itemVariants}>
                <VStack align="start" spacing={4}>
                  <HStack>
                    <Icon 
                      as={MdLanguage} 
                      boxSize={5} 
                      color={useColorModeValue("blue.500", "blue.300")} 
                    />
                    <Text
                      fontSize="lg"
                      fontWeight="medium"
                      color={useColorModeValue("gray.700", "gray.200")}
                    >
                      Connect on Social Media
                    </Text>
                  </HStack>
                  
                  <Flex wrap="wrap" gap={4}>
                    {socialLinks.map((link, index) => (
                      <Tooltip key={index} label={link.name} placement="top">
                        <MotionCircle
                          size="50px"
                          bg={useColorModeValue(`${link.color}.50`, `${link.color}.900`)}
                          color={useColorModeValue(`${link.color}.500`, `${link.color}.300`)}
                          cursor="pointer"
                          as="a"
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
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
                      </Tooltip>
                    ))}
                  </Flex>
                  
                  <Text
                    fontSize="sm"
                    color={useColorModeValue("gray.600", "gray.400")}
                  >
                    Follow me for updates on my latest projects and tech insights.
                  </Text>
                </VStack>
              </MotionBox>
              
              {/* Availability schedule */}
              <MotionBox variants={itemVariants}>
                <VStack align="start" spacing={4}>
                  <HStack>
                    <Icon 
                      as={MdOutlineSchedule} 
                      boxSize={5} 
                      color={useColorModeValue("purple.500", "purple.300")} 
                    />
                    <Text
                      fontSize="lg"
                      fontWeight="medium"
                      color={useColorModeValue("gray.700", "gray.200")}
                    >
                      Availability Schedule
                    </Text>
                  </HStack>
                  
                  <VStack 
                    align="stretch" 
                    spacing={2} 
                    width="full"
                    bg={cardBg}
                    borderRadius="md"
                    p={3}
                    boxShadow="sm"
                    borderWidth="1px"
                    borderColor={glassBorder}
                  >
                    {availabilitySchedule.map((day, index) => (
                      <HStack 
                        key={index} 
                        justify="space-between"
                        p={2}
                        borderRadius="md"
                        bg={index % 2 === 0 ? 
                          useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(45, 55, 72, 0.5)") : 
                          "transparent"
                        }
                      >
                        <Text 
                          fontSize="sm"
                          fontWeight="medium"
                          color={useColorModeValue("gray.700", "gray.200")}
                        >
                          {day.day}
                        </Text>
                        <HStack>
                          <Text 
                            fontSize="sm"
                            color={useColorModeValue("gray.600", "gray.400")}
                          >
                            {day.hours}
                          </Text>
                          {day.available ? (
                            <Badge colorScheme="green" variant="subtle" borderRadius="full">
                              <Icon as={MdOutlineVerified} boxSize={3} />
                            </Badge>
                          ) : (
                            <Badge colorScheme="gray" variant="subtle" borderRadius="full">
                              •
                            </Badge>
                          )}
                        </HStack>
                      </HStack>
                    ))}
                  </VStack>
                  
                  <HStack>
                    <Icon 
                      as={FaCalendarCheck} 
                      boxSize={4} 
                      color={useColorModeValue("green.500", "green.300")} 
                    />
                    <Text
                      fontSize="sm"
                      color={useColorModeValue("gray.600", "gray.400")}
                    >
                      All times are in Central Africa Time (CAT)
                    </Text>
                  </HStack>
                </VStack>
              </MotionBox>
            </SimpleGrid>
          </MotionBox>
          
          {/* Professional areas and CTA */}
          <MotionBox
            p={{ base: 6, md: 8 }}
            borderTopWidth="1px"
            borderColor={glassBorder}
            position="relative"
            zIndex="1"
            variants={itemVariants}
            textAlign="center"
          >
            <VStack spacing={6}>
              <Text
                fontSize="lg"
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Professional Areas
              </Text>
              
              <HStack spacing={4} justify="center" wrap="wrap">
                {professionalAreas.map((area, index) => (
                  <MotionBadge
                    key={index}
                    display="flex"
                    alignItems="center"
                    px={4}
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
                    <Icon as={area.icon} mr={2} boxSize={4} />
                    {area.name}
                  </MotionBadge>
                ))}
              </HStack>
              
              <Divider maxW="md" mx="auto" my={2} />
              
              <MotionBox
                animate={pulseAnimation}
                width="full"
                maxW="md"
                mx="auto"
              >
                <Button
                  as={RouterLink}
                  to="/projects"
                  rightIcon={<MdArrowForward />}
                  bgGradient={accentGradient}
                  colorScheme="blue"
                  size="lg"
                  fontWeight="bold"
                  px={8}
                  py={6}
                  borderRadius="full"
                  boxShadow="md"
                  _hover={{
                    bgGradient: accentGradient,
                    opacity: 0.9,
                    transform: 'translateY(-2px)',
                    boxShadow: 'lg'
                  }}
                  width={{ base: "full", md: "auto" }}
                >
                  Explore My Work
                </Button>
              </MotionBox>
            </VStack>
          </MotionBox>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default ContactInfo;