import { useState, useEffect } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Image, 
  HStack, 
  VStack,
  Container,
  Flex,
  Icon,
  Badge,
  SimpleGrid,
  Divider,
  Button,
  useColorModeValue,
  Tooltip,
  chakra
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaTwitter, FaDownload, FaCode, FaLaptopCode, FaNetworkWired } from 'react-icons/fa';
import { MdBusinessCenter, MdLocationOn, MdEmail, MdArrowOutward } from 'react-icons/md';

import BreadcrumbNav from '../../../components/Breadcrumb';
import Headshot from '../../../assets/HEADSHOT.png';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionImage = motion(Image);
const MotionBadge = motion(Badge);

// Professional skills data
const professionalSkills = [
  { name: "Software Development", icon: FaCode, color: "blue" },
  { name: "System Architecture", icon: FaLaptopCode, color: "purple" },
  { name: "Entrepreneurship", icon: MdBusinessCenter, color: "green" },
  { name: "Networking", icon: FaNetworkWired, color: "orange" }
];

// Social media links
const socialLinks = [
  { platform: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com", color: "linkedin" },
  { platform: "GitHub", icon: FaGithub, href: "https://github.com", color: "gray" },
  { platform: "Twitter", icon: FaTwitter, href: "https://twitter.com", color: "twitter" }
];

const AboutHero = ({ breadcrumbItems, pageTitle }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  
  // Animate when in view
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
      "linear(to-r, blue.400, purple.500)",
      "linear(to-r, blue.300, purple.400)"
    );
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(45, 55, 72, 0.8)"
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };
  
  return (
    <Box w="100%">
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        {/* Breadcrumb */}
        <MotionBox variants={itemVariants}>
          <BreadcrumbNav 
            items={breadcrumbItems} 
            pageName={pageTitle} 
          />
        </MotionBox>
        
        {/* Main Hero Section */}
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
          mb={2}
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
          
          {/* Content */}
          <Flex 
            direction={{ base: "column", md: "row" }}
            align="center"
            position="relative"
            zIndex="1"
          >
            {/* Left column - Profile image */}
            <MotionBox
              width={{ base: "100%", md: "40%" }}
              p={8}
              textAlign="center"
              variants={itemVariants}
            >
              <MotionBox
                position="relative"
                width="fit-content"
                mx="auto"
                variants={imageVariants}
              >
                <Box
                  position="absolute"
                  top="0"
                  left="0"
                  right="0"
                  bottom="0"
                  borderRadius="full"
                  bgGradient={accentGradient}
                  opacity="0.2"
                  filter="blur(15px)"
                />
                
                <Box
                  borderRadius="full"
                  borderWidth="4px"
                  borderColor={useColorModeValue("white", "gray.800")}
                  boxShadow="xl"
                  overflow="hidden"
                  width={{ base: "200px", lg: "240px" }}
                  height={{ base: "200px", lg: "240px" }}
                  position="relative"
                >
                  <MotionImage
                    src={Headshot}
                    alt="Adrian Mphwanthe"
                    objectFit="cover"
                    width="100%"
                    height="100%"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </Box>
                
                {/* Status badge */}
                <MotionBadge
                  position="absolute"
                  bottom="6px"
                  right={{base: 0, md: "17px"}} // "17px"
                  bg={useColorModeValue("green.50", "green.900")}
                  color={useColorModeValue("green.600", "green.200")}
                  boxShadow="md"
                  borderRadius="full"
                  px={3}
                  py={1}
                  fontSize="xs"
                  fontWeight="bold"
                  borderWidth="1px"
                  borderColor={useColorModeValue("green.100", "green.700")}
                  display="flex"
                  alignItems="center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.8, duration: 0.3 }
                  }}
                >
                  <Box
                    w={2}
                    h={2}
                    borderRadius="full"
                    bg={useColorModeValue("green.500", "green.400")}
                    mr={2}
                  />
                  Available for Projects
                </MotionBadge>
              </MotionBox>
              
              {/* Social links */}
              <MotionFlex
                justify="center"
                mt={6}
                gap={3}
                variants={itemVariants}
              >
                {socialLinks.map((social, index) => (
                  <Tooltip key={index} label={social.platform} placement="top">
                    <MotionBox
                      as="a"
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      width="40px"
                      height="40px"
                      borderRadius="full"
                      bg={useColorModeValue(`${social.color}.50`, `${social.color}.900`)}
                      color={useColorModeValue(`${social.color}.600`, `${social.color}.200`)}
                      boxShadow="sm"
                      borderWidth="1px"
                      borderColor={useColorModeValue(`${social.color}.100`, `${social.color}.700`)}
                      _hover={{
                        transform: 'translateY(-2px)',
                        boxShadow: 'md'
                      }}
                      transition="all 0.2s"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon as={social.icon} boxSize={5} />
                    </MotionBox>
                  </Tooltip>
                ))}
              </MotionFlex>
            </MotionBox>
            
            {/* Right column - Profile info */}
            <MotionBox
              width={{ base: "100%", md: "60%" }}
              p={8}
              bg={cardBg}
              backdropFilter="blur(10px)"
              variants={itemVariants}
            >
              <VStack align="start" spacing={6}>
                <MotionBox variants={itemVariants}>
                  <MotionBadge
                    colorScheme="purple"
                    variant="subtle"
                    mb={2}
                    fontSize="xs"
                    textTransform="uppercase"
                    letterSpacing="wider"
                  >
                    Software Developer & Entrepreneur
                  </MotionBadge>
                  
                  <MotionHeading
                    as="h1"
                    fontSize={{ base: "3xl", md: "4xl" }}
                    fontWeight="bold"
                    bgGradient={accentGradient}
                    bgClip="text"
                    lineHeight="1.2"
                  >
                    Adrian Mphwanthe
                  </MotionHeading>
                </MotionBox>
                
                <MotionText
                  fontSize={{ base: "md", md: "lg" }}
                  color={useColorModeValue("gray.600", "gray.300")}
                  variants={itemVariants}
                >
                  Passionate software developer & entrepreneur with a knack for
                  creating innovative solutions that make a difference. Specializing in
                  web development, system architecture, and business strategy.
                </MotionText>
                
                {/* Contact info */}
                <MotionBox width="100%" variants={itemVariants}>
                  <SimpleGrid 
                    columns={{ base: 1, md: 2 }} 
                    spacing={2}
                    py={2}
                    borderTopWidth={"1px"}
                    borderBottomWidth={"1px"}
                    borderTopColor={glassBorder}
                    borderBottomColor={glassBorder}
                  >
                    <HStack>
                      <Icon 
                        as={MdLocationOn} 
                        boxSize={5} 
                        color={useColorModeValue("blue.500", "blue.300")} 
                      />
                      <Text color={useColorModeValue("gray.600", "gray.300")}>
                        Lilongwe, Malawi
                      </Text>
                    </HStack>
                    
                    <HStack>
                      <Icon 
                        as={MdEmail} 
                        boxSize={5} 
                        color={useColorModeValue("blue.500", "blue.300")} 
                      />
                      <Text color={useColorModeValue("gray.600", "gray.300")}>
                        adrian.mphwanthe@gmail.com
                      </Text>
                    </HStack>
                  </SimpleGrid>
                </MotionBox>
                
                {/* Skills */}
                <MotionBox width="100%" variants={itemVariants}>
                  <Text 
                    fontWeight="medium" 
                    mb={3}
                    fontSize="sm"
                    color={useColorModeValue("gray.700", "gray.200")}
                    textTransform="uppercase"
                    letterSpacing="wide"
                  >
                    Core Expertise
                  </Text>
                  
                  <Flex wrap="wrap" gap={3}>
                    {professionalSkills.map((skill, index) => (
                      <MotionBadge
                        key={index}
                        display="flex"
                        alignItems="center"
                        px={3}
                        py={2}
                        borderRadius="full"
                        bg={useColorModeValue(`${skill.color}.50`, `${skill.color}.900`)}
                        color={useColorModeValue(`${skill.color}.600`, `${skill.color}.200`)}
                        fontWeight="medium"
                        boxShadow="sm"
                        borderWidth="1px"
                        borderColor={useColorModeValue(`${skill.color}.100`, `${skill.color}.700`)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon as={skill.icon} mr={2} boxSize={4} />
                        {skill.name}
                      </MotionBadge>
                    ))}
                  </Flex>
                </MotionBox>
                
                {/* CTA buttons */}
                <MotionFlex
                  width="100%"
                  gap={4}
                  mt={2}
                  direction={{ base: "column", sm: "row" }}
                  variants={itemVariants}
                >
                  <Button
                    as={RouterLink}
                    to="/contact"
                    colorScheme="blue"
                    size="md"
                    rightIcon={<MdArrowOutward />}
                    flex={{ base: "1", sm: "initial" }}
                    bgGradient={accentGradient}
                    _hover={{
                      bgGradient: accentGradient,
                      opacity: 0.9,
                      transform: 'translateY(-2px)',
                      boxShadow: 'lg'
                    }}
                  >
                    Get in Touch
                  </Button>
                  
                  <Button
                    leftIcon={<FaDownload />}
                    variant="outline"
                    size="md"
                    borderColor={useColorModeValue("purple.300", "purple.500")}
                    color={useColorModeValue("purple.600", "purple.300")}
                    _hover={{
                      bg: useColorModeValue("purple.50", "rgba(159, 122, 234, 0.1)"),
                      transform: 'translateY(-2px)',
                      boxShadow: 'md'
                    }}
                    flex={{ base: "1", sm: "initial" }}
                  >
                    Download Resume
                  </Button>
                </MotionFlex>
              </VStack>
            </MotionBox>
          </Flex>
          
          {/* Stats section */}
          <MotionBox
            borderTopWidth="1px"
            borderColor={glassBorder}
            bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
            p={6}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("blue.500", "blue.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.3, duration: 0.5 }
                  }}
                >
                  5+
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Years of Experience
                </Text>
              </VStack>
              
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("purple.500", "purple.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.4, duration: 0.5 }
                  }}
                >
                  20+
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Projects Completed
                </Text>
              </VStack>
              
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("green.500", "green.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.5, duration: 0.5 }
                  }}
                >
                  10+
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Satisfied Clients
                </Text>
              </VStack>
              
              <VStack align="center">
                <MotionHeading
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight="bold"
                  color={useColorModeValue("orange.500", "orange.300")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: 0.6, duration: 0.5 }
                  }}
                >
                  3
                </MotionHeading>
                <Text 
                  fontSize="sm" 
                  fontWeight="medium"
                  color={useColorModeValue("gray.600", "gray.400")}
                  textAlign="center"
                >
                  Startups Founded
                </Text>
              </VStack>
            </SimpleGrid>
          </MotionBox>
        </MotionBox>
        
        {/* Professional summary card */}
        <MotionBox
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          overflow="hidden"
          boxShadow="md"
          position="relative"
          p={6}
          variants={itemVariants}
        >
          <Flex 
            direction={{ base: "column", md: "row" }}
            align="center"
            gap={6}
          >
            <Box flex="1">
              <Heading 
                size="md" 
                mb={4}
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Professional Summary
              </Heading>
              
              <Text
                color={useColorModeValue("gray.600", "gray.300")}
                fontSize="md"
                lineHeight="tall"
              >
                I'm a versatile software developer and entrepreneur with a passion for creating 
                innovative digital solutions. With expertise in web development, system architecture, 
                and business strategy, I bridge the gap between technical excellence and business value. 
                My approach combines cutting-edge technology with entrepreneurial thinking to deliver 
                results that exceed expectations.
              </Text>
            </Box>
            
            <Divider 
              orientation={{ base: "horizontal", md: "vertical" }}
              height={{ base: "auto", md: "120px" }}
              mx={{ base: 0, md: 4 }}
              borderColor={useColorModeValue("gray.200", "gray.700")}
            />
            
            <VStack align="start" spacing={3} minW={{ base: "100%", md: "200px" }}>
              <Heading 
                size="sm" 
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Areas of Focus
              </Heading>
              
              <VStack align="start" spacing={2}>
                <HStack>
                  <Icon 
                    as={FaCode} 
                    color={useColorModeValue("blue.500", "blue.300")} 
                  />
                  <Text color={useColorModeValue("gray.600", "gray.300")}>
                    Full-Stack Development
                  </Text>
                </HStack>

                <Divider borderColor={glassBorder} />
                
                <HStack>
                  <Icon 
                    as={FaLaptopCode} 
                    color={useColorModeValue("purple.500", "purple.300")} 
                  />
                  <Text color={useColorModeValue("gray.600", "gray.300")}>
                    System Architecture
                  </Text>
                </HStack>
                
                <Divider borderColor={glassBorder} />

                <HStack>
                  <Icon 
                    as={MdBusinessCenter} 
                    color={useColorModeValue("green.500", "green.300")} 
                  />
                  <Text color={useColorModeValue("gray.600", "gray.300")}>
                    Business Strategy
                  </Text>
                </HStack>

                <Divider borderColor={glassBorder} />
                
                <HStack>
                  <Icon 
                    as={FaNetworkWired} 
                    color={useColorModeValue("orange.500", "orange.300")} 
                  />
                  <Text color={useColorModeValue("gray.600", "gray.300")}>
                    Network Solutions
                  </Text>
                </HStack>
              </VStack>
            </VStack>
          </Flex>
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default AboutHero;