import { useState, useEffect, useRef } from 'react';
import {
  Box,
  Text,
  VStack,
  HStack,
  Flex,
  Icon,
  useColorModeValue,
  Heading,
  Button,
  Container,
  Input,
  Textarea,
  FormControl,
  FormLabel,
  FormErrorMessage,
  InputGroup,
  InputLeftElement,
  useToast,
  Badge,
  SimpleGrid,
  Divider,
  useBreakpointValue,
  chakra,
  Tooltip,
  IconButton
} from '@chakra-ui/react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaUser, 
  FaEnvelope, 
  FaLinkedin, 
  FaGithub, 
  FaTwitter,
  FaArrowRight,
  FaCheckCircle,
  FaCode,
  FaLaptopCode,
  FaNetworkWired
} from 'react-icons/fa';
import { 
  MdSend, 
  MdOutlineContactSupport, 
  MdArrowOutward,
  MdMessage,
  MdBusinessCenter,
  MdOutlineSchedule,
  MdLocationOn
} from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionButton = motion(Button);
const MotionBadge = motion(Badge);
const MotionInput = motion(Input);
const MotionTextarea = motion(Textarea);

// Expertise areas for quick selection
const expertiseAreas = [
  { label: "Web Development", icon: FaCode, color: "blue" },
  { label: "Software Architecture", icon: FaLaptopCode, color: "purple" },
  { label: "Business Strategy", icon: MdBusinessCenter, color: "green" },
  { label: "Networking", icon: FaNetworkWired, color: "orange" }
];

// Availability schedule
const availabilitySchedule = [
  { day: "Monday", hours: "9:00 AM - 5:00 PM" },
  { day: "Tuesday", hours: "9:00 AM - 5:00 PM" },
  { day: "Wednesday", hours: "9:00 AM - 5:00 PM" },
  { day: "Thursday", hours: "9:00 AM - 5:00 PM" },
  { day: "Friday", hours: "9:00 AM - 3:00 PM" }
];

// Social media links
const socialLinks = [
  { platform: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com", color: "linkedin" },
  { platform: "GitHub", icon: FaGithub, href: "https://github.com", color: "gray" },
  { platform: "Twitter", icon: FaTwitter, href: "https://twitter.com", color: "twitter" }
];

// Main ContactCTA component with glassmorphic design
const ContactCTA = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    subject: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedExpertise, setSelectedExpertise] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const toast = useToast();
  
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
  const inputBg = useColorModeValue(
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
  
  // Form handling
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };
  
  const selectExpertise = (expertise) => {
    setSelectedExpertise(expertise);
    setFormState(prev => ({ 
      ...prev, 
      subject: `Inquiry about ${expertise.label}` 
    }));
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formState.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formState.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!formState.message.trim()) {
      newErrors.message = "Message is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate form submission
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccess(true);
        
        // Reset form after showing success
        setTimeout(() => {
          setFormState({
            name: '',
            email: '',
            message: '',
            subject: ''
          });
          setSelectedExpertise(null);
          setShowSuccess(false);
        }, 3000);
        
        // Show success toast
        toast({
          title: "Message sent!",
          description: "I'll get back to you as soon as possible.",
          status: "success",
          duration: 5000,
          isClosable: true,
          position: "bottom-right"
        });
      }, 1500);
    }
  };
  
  // Responsive layout
  const formLayout = useBreakpointValue({ 
    base: "column", 
    lg: "row" 
  });
  
  return (
    <Box maxW="container.xl">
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
        boxShadow="xl"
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
        
        {/* Header section */}
        <Box 
          p={8}
          position="relative"
          zIndex="1"
        >
          <MotionBox
            variants={itemVariants}
          >
            <VStack spacing={2} align="center" mb={6}>
              <MotionBadge 
                colorScheme="blue" 
                px={3} 
                py={1} 
                borderRadius="full" 
                textTransform="uppercase"
                letterSpacing="wider"
                fontWeight="bold"
                fontSize="xs"
                variants={itemVariants}
              >
                Let's Connect
              </MotionBadge>
              
              <MotionHeading
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                textAlign="center"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Get in Touch
              </MotionHeading>
              
              <MotionText
                fontSize="md"
                textAlign="center"
                color={useColorModeValue("gray.600", "gray.400")}
                maxW="2xl"
                mt={2}
                variants={itemVariants}
              >
                Have a project in mind or want to discuss a potential collaboration? I'm just a message away.
              </MotionText>
            </VStack>
          </MotionBox>
          
          {/* Quick expertise selection */}
          <MotionBox
            variants={itemVariants}
            mb={6}
          >
            <Text
              fontSize="sm"
              fontWeight="medium"
              mb={3}
              textAlign="center"
              color={useColorModeValue("gray.600", "gray.400")}
            >
              I'm interested in discussing:
            </Text>
            
            <Flex 
              justify="center" 
              wrap="wrap" 
              gap={3}
            >
              {expertiseAreas.map((expertise, index) => (
                <Button
                  key={index}
                  size="sm"
                  leftIcon={<Icon as={expertise.icon} />}
                  colorScheme={expertise.color}
                  variant={selectedExpertise === expertise ? "solid" : "outline"}
                  onClick={() => selectExpertise(expertise)}
                  borderRadius="full"
                  _hover={{
                    transform: 'translateY(-2px)',
                    boxShadow: 'md'
                  }}
                  transition="all 0.2s"
                >
                  {expertise.label}
                </Button>
              ))}
            </Flex>
          </MotionBox>
          
          {/* Contact form and info */}
          <MotionFlex
            direction={formLayout}
            gap={8}
            variants={itemVariants}
          >
            {/* Contact form */}
            <Box flex="1">
              <AnimatePresence mode="wait">
                {showSuccess ? (
                  <MotionFlex
                    direction="column"
                    align="center"
                    justify="center"
                    bg={useColorModeValue("green.50", "rgba(72, 187, 120, 0.1)")}
                    color={useColorModeValue("green.600", "green.200")}
                    p={8}
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor={useColorModeValue("green.100", "green.700")}
                    height="100%"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Icon as={FaCheckCircle} boxSize={12} mb={4} />
                    <Heading size="md" mb={2}>Message Sent!</Heading>
                    <Text textAlign="center">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </Text>
                  </MotionFlex>
                ) : (
                  <MotionBox
                    as="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <VStack spacing={4}>
                      <FormControl isInvalid={errors.name}>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={FaUser} color={useColorModeValue("gray.500", "gray.400")} />
                          </InputLeftElement>
                          <MotionInput
                            name="name"
                            placeholder="Your Name"
                            value={formState.name}
                            onChange={handleInputChange}
                            bg={inputBg}
                            backdropFilter="blur(5px)"
                            borderRadius="md"
                            borderColor={useColorModeValue("gray.300", "gray.600")}
                            _hover={{
                              borderColor: useColorModeValue("blue.300", "blue.400")
                            }}
                            _focus={{
                              borderColor: useColorModeValue("blue.400", "blue.300"),
                              boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                            }}
                            whileFocus={{ scale: 1.01 }}
                          />
                        </InputGroup>
                        {errors.name && (
                          <FormErrorMessage>{errors.name}</FormErrorMessage>
                        )}
                      </FormControl>
                      
                      <FormControl isInvalid={errors.email}>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={FaEnvelope} color={useColorModeValue("gray.500", "gray.400")} />
                          </InputLeftElement>
                          <MotionInput
                            name="email"
                            type="email"
                            placeholder="Your Email"
                            value={formState.email}
                            onChange={handleInputChange}
                            bg={inputBg}
                            backdropFilter="blur(5px)"
                            borderRadius="md"
                            borderColor={useColorModeValue("gray.300", "gray.600")}
                            _hover={{
                              borderColor: useColorModeValue("blue.300", "blue.400")
                            }}
                            _focus={{
                              borderColor: useColorModeValue("blue.400", "blue.300"),
                              boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                            }}
                            whileFocus={{ scale: 1.01 }}
                          />
                        </InputGroup>
                        {errors.email && (
                          <FormErrorMessage>{errors.email}</FormErrorMessage>
                        )}
                      </FormControl>
                      
                      <FormControl>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={MdMessage} color={useColorModeValue("gray.500", "gray.400")} />
                          </InputLeftElement>
                          <MotionInput
                            name="subject"
                            placeholder="Subject"
                            value={formState.subject}
                            onChange={handleInputChange}
                            bg={inputBg}
                            backdropFilter="blur(5px)"
                            borderRadius="md"
                            borderColor={useColorModeValue("gray.300", "gray.600")}
                            _hover={{
                              borderColor: useColorModeValue("blue.300", "blue.400")
                            }}
                            _focus={{
                              borderColor: useColorModeValue("blue.400", "blue.300"),
                              boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                            }}
                            whileFocus={{ scale: 1.01 }}
                          />
                        </InputGroup>
                      </FormControl>
                      
                      <FormControl isInvalid={errors.message}>
                        <MotionTextarea
                          name="message"
                          placeholder="Your Message"
                          value={formState.message}
                          onChange={handleInputChange}
                          bg={inputBg}
                          backdropFilter="blur(5px)"
                          borderRadius="md"
                          borderColor={useColorModeValue("gray.300", "gray.600")}
                          _hover={{
                            borderColor: useColorModeValue("blue.300", "blue.400")
                          }}
                          _focus={{
                            borderColor: useColorModeValue("blue.400", "blue.300"),
                            boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                          }}
                          rows={5}
                          resize="vertical"
                          whileFocus={{ scale: 1.01 }}
                        />
                        {errors.message && (
                          <FormErrorMessage>{errors.message}</FormErrorMessage>
                        )}
                      </FormControl>
                      
                      <MotionButton
                        type="submit"
                        colorScheme="blue"
                        width="full"
                        rightIcon={<MdSend />}
                        isLoading={isSubmitting}
                        loadingText="Sending..."
                        bgGradient={accentGradient}
                        _hover={{
                          bgGradient: accentGradient,
                          opacity: 0.9,
                          transform: 'translateY(-2px)',
                          boxShadow: 'lg'
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Send Message
                      </MotionButton>
                    </VStack>
                  </MotionBox>
                )}
              </AnimatePresence>
            </Box>
            
            {/* Contact information */}
            <VStack 
              align="start" 
              spacing={6} 
              flex="1"
              bg={useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(26, 32, 44, 0.5)")}
              p={6}
              borderRadius="lg"
              borderWidth="1px"
              borderColor={glassBorder}
              backdropFilter="blur(7px)"
            >
              <Heading size="md" color={useColorModeValue("gray.700", "gray.200")}>
                Contact Information
              </Heading>
              
              <VStack align="start" spacing={4} width="full">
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
                    as={FaEnvelope} 
                    boxSize={5} 
                    color={useColorModeValue("blue.500", "blue.300")} 
                  />
                  <Text color={useColorModeValue("gray.600", "gray.300")}>
                    contact@example.com
                  </Text>
                </HStack>
                
                <Box width="full">
                  <Text 
                    fontWeight="medium" 
                    mb={2}
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    <Icon 
                      as={MdOutlineSchedule} 
                      boxSize={5} 
                      color={useColorModeValue("blue.500", "blue.300")} 
                      mr={2}
                    />
                    Availability
                  </Text>
                  
                  <VStack align="start" pl={7} spacing={1}>
                    {availabilitySchedule.map((schedule, index) => (
                      <HStack key={index} fontSize="sm" spacing={2}>
                        <Text 
                          fontWeight="medium"
                          width="100px"
                          color={useColorModeValue("gray.600", "gray.400")}
                        >
                          {schedule.day}:
                        </Text>
                        <Text color={useColorModeValue("gray.700", "gray.300")}>
                          {schedule.hours}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
                
                <Divider borderColor={useColorModeValue("gray.200", "gray.700")} />
                
                <Box width="full">
                  <Text 
                    fontWeight="medium" 
                    mb={3}
                    color={useColorModeValue("gray.700", "gray.200")}
                  >
                    Connect with me
                  </Text>
                  
                  <HStack spacing={3}>
                    {socialLinks.map((social, index) => (
                      <Tooltip key={index} label={social.platform} placement="top">
                        <IconButton
                          as="a"
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.platform}
                          icon={<Icon as={social.icon} boxSize={5} />}
                          colorScheme={social.color}
                          variant="ghost"
                          size="md"
                          borderRadius="full"
                          _hover={{
                            transform: 'translateY(-2px)',
                            boxShadow: 'md'
                          }}
                          transition="all 0.2s"
                        />
                      </Tooltip>
                    ))}
                  </HStack>
                </Box>
                
                <Box width="full" pt={2}>
                  <Button
                    as={RouterLink}
                    to="/about"
                    variant="outline"
                    size="sm"
                    width="full"
                    borderRadius="md"
                    rightIcon={<FaArrowRight />}
                    borderColor={useColorModeValue("purple.300", "purple.500")}
                    color={useColorModeValue("purple.600", "purple.300")}
                    _hover={{
                      bg: useColorModeValue("purple.50", "rgba(159, 122, 234, 0.1)"),
                      transform: 'translateY(-2px)',
                      boxShadow: 'sm'
                    }}
                  >
                    Learn more about me
                  </Button>
                </Box>
              </VStack>
            </VStack>
          </MotionFlex>
        </Box>
        
        {/* Footer section */}
        <MotionBox
          p={6}
          borderTopWidth="1px"
          borderColor={glassBorder}
          bg={useColorModeValue("rgba(0, 0, 0, 0.02)", "rgba(255, 255, 255, 0.02)")}
          position="relative"
          zIndex="1"
          variants={itemVariants}
        >
          <Flex 
            direction={{ base: "column", md: "row" }}
            align="center"
            justify="space-between"
            gap={4}
          >
            <HStack spacing={3}>
              <Icon 
                as={MdOutlineContactSupport} 
                boxSize={6} 
                color={useColorModeValue("purple.500", "purple.300")} 
              />
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.400")}
              >
                Typically respond within 24-48 hours
              </Text>
            </HStack>
            
            <MotionButton
              as={RouterLink}
              to="/contact"
              variant="solid"
              size="sm"
              rightIcon={<MdArrowOutward />}
              colorScheme="blue"
              bgGradient={accentGradient}
              _hover={{
                bgGradient: accentGradient,
                opacity: 0.9,
                transform: 'translateY(-2px)',
                boxShadow: 'md'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Full Contact Page
            </MotionButton>
          </Flex>
        </MotionBox>
      </MotionBox>
      
      {/* Alternative contact methods */}
      <MotionBox
        mt={2}
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="md"
        position="relative"
        p={6}
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        variants={itemVariants}
      >
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          <VStack align="start" spacing={2}>
            <Heading size="sm" color={useColorModeValue("gray.700", "gray.200")}>
              For Business Inquiries
            </Heading>
            <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
              Looking to discuss a potential business partnership or venture?
            </Text>
            <Button
              size="sm"
              variant="ghost"
              colorScheme="blue"
              rightIcon={<FaArrowRight />}
              as={RouterLink}
              to="/contact?type=business"
            >
              Business Contact
            </Button>
          </VStack>
          
          <VStack align="start" spacing={2}>
            <Heading size="sm" color={useColorModeValue("gray.700", "gray.200")}>
              For Technical Projects
            </Heading>
            <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
              Need help with software development or technical consulting?
            </Text>
            <Button
              size="sm"
              variant="ghost"
              colorScheme="purple"
              rightIcon={<FaArrowRight />}
              as={RouterLink}
              to="/contact?type=technical"
            >
              Technical Contact
            </Button>
          </VStack>
          
          <VStack align="start" spacing={2}>
            <Heading size="sm" color={useColorModeValue("gray.700", "gray.200")}>
              Schedule a Call
            </Heading>
            <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
              Prefer to discuss your project in a direct conversation?
            </Text>
            <Button
              size="sm"
              variant="ghost"
              colorScheme="green"
              rightIcon={<FaArrowRight />}
              as="a"
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Call
            </Button>
          </VStack>
        </SimpleGrid>
      </MotionBox>
    </Box>
  );
};

export default ContactCTA;

