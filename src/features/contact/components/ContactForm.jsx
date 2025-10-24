import { 
  useColorModeValue, 
  Text, 
  Heading,
  Icon, 
  Box, 
  VStack, 
  FormControl, 
  FormLabel, 
  Input, 
  Textarea, 
  Button, 
  HStack, 
  InputGroup, 
  InputLeftElement, 
  Container,
  Flex,
  FormErrorMessage,
  useToast,
  Select,
  Checkbox,
  Divider,
  Badge,
  Tooltip,
  Circle,
  Grid,
  GridItem
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { 
  MdOutlineAccountCircle, 
  MdSend, 
  MdSubject, 
  MdOutlineBusinessCenter,
  MdOutlineCheckCircle,
  MdErrorOutline,
  MdLock,
  MdOutlineInfo
} from 'react-icons/md';
import { 
  EmailIcon, 
  PhoneIcon, 
  InfoIcon 
} from '@chakra-ui/icons';
import { FaCode, FaLaptopCode, FaNetworkWired } from 'react-icons/fa';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionBadge = motion(Badge);

// Project types
const projectTypes = [
  { value: 'web', label: 'Web Development', icon: FaCode },
  { value: 'app', label: 'App Development', icon: FaLaptopCode },
  { value: 'consulting', label: 'Technical Consulting', icon: MdOutlineBusinessCenter },
  { value: 'network', label: 'Network Solutions', icon: FaNetworkWired },
  { value: 'other', label: 'Other', icon: InfoIcon }
];

const ContactForm = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const toast = useToast();
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
    subscribe: false
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };
  
  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    return newErrors;
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      
      toast({
        title: 'Message sent!',
        description: "I'll get back to you as soon as possible.",
        status: 'success',
        duration: 5000,
        isClosable: true,
        position: 'top-right',
      });
      
      // Reset form after submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: '',
        subscribe: false
      });
      
      // Reset form submitted state after delay
      setTimeout(() => {
        setFormSubmitted(false);
      }, 3000);
    }, 1500);
  };
  
  // Glassmorphic styles
  const glassBg = useColorModeValue(
    "rgba(255, 255, 255, 0.7)", 
    "rgba(26, 32, 44, 0.7)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  const inputBg = useColorModeValue(
    "rgba(255, 255, 255, 0.9)", 
    "rgba(45, 55, 72, 0.9)"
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
  
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 15,
        delay: 0.3
      }
    },
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 10 
      }
    },
    tap: { 
      scale: 0.98,
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      transition: { 
        type: "spring", 
        stiffness: 500, 
        damping: 15 
      }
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
          
          {/* Form header */}
          <MotionBox
            p={{ base: 6, md: 8 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <VStack spacing={2} align="center" textAlign="center" maxW="xl" mx="auto">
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
                Make A Request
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
                Make A Request
              </Text>
              
              {/* <MotionText  
                fontSize="2xl" 
                fontWeight="600"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Leave Your Message
              </MotionText> */}

              <MotionHeading
                as="h2"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Leave Your Message
              </MotionHeading>
              
              <MotionText
                fontSize="md"
                color={useColorModeValue("gray.600", "gray.300")}
                maxW="md"
                variants={itemVariants}
              >
                Have a project in mind or want to collaborate? Fill out the form below and I'll get back to you as soon as possible.
              </MotionText>
            </VStack>
          </MotionBox>
          
          <Divider borderColor={glassBorder} />
          
          {/* Form content */}
          <MotionBox
            p={{ base: 6, md: 8 }}
            position="relative"
            zIndex="1"
            variants={itemVariants}
          >
            <form onSubmit={handleSubmit}>
              <Grid 
                templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                gap={6}
                maxW="3xl"
                mx="auto"
              >
                {/* Name field */}
                <GridItem>
                  <MotionBox variants={itemVariants}>
                    <FormControl isRequired isInvalid={errors.name}>
                      <FormLabel 
                        htmlFor="name"
                        fontSize="sm"
                        fontWeight="medium"
                        color={useColorModeValue("gray.700", "gray.300")}
                      >
                        Your Name
                      </FormLabel>
                      <InputGroup>
                        <InputLeftElement 
                          pointerEvents="none"
                        >
                          <Icon  
                              as={MdOutlineAccountCircle}
                              color={useColorModeValue('blue.500', 'blue.300')} 
                              boxSize={5} 
                            />
                        </InputLeftElement>
                        <Input 
                          id="name" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          type="text"
                          placeholder="Enter your name"
                          boxShadow="sm"  
                          bg={inputBg}
                          borderColor={useColorModeValue("gray.300", "gray.600")}
                          _hover={{
                            borderColor: useColorModeValue("blue.300", "blue.400")
                          }}
                          _focus={{
                            borderColor: useColorModeValue("blue.400", "blue.300"),
                            boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                          }}
                          pl={10}
                        />
                      </InputGroup>
                      {errors.name && (
                        <FormErrorMessage>
                          <Icon as={MdErrorOutline} mr={1} />
                          {errors.name}
                        </FormErrorMessage>
                      )}
                    </FormControl>
                  </MotionBox>
                </GridItem>
                
                {/* Email field */}
                <GridItem>
                  <MotionBox variants={itemVariants}>
                    <FormControl isRequired isInvalid={errors.email}>
                      <FormLabel 
                        htmlFor="email"
                        fontSize="sm"
                        fontWeight="medium"
                        color={useColorModeValue("gray.700", "gray.300")}
                      >
                        Email Address
                      </FormLabel>
                      <InputGroup>
                        <InputLeftElement 
                          pointerEvents="none"
                        >
                          <EmailIcon 
                            color={useColorModeValue('blue.500', 'blue.300')} 
                            boxSize={5} 
                          />
                        </InputLeftElement>
                        <Input 
                          id="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          type="email"
                          placeholder="Enter your email"
                          boxShadow="sm"  
                          bg={inputBg}
                          borderColor={useColorModeValue("gray.300", "gray.600")}
                          _hover={{
                            borderColor: useColorModeValue("blue.300", "blue.400")
                          }}
                          _focus={{
                            borderColor: useColorModeValue("blue.400", "blue.300"),
                            boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                          }}
                          pl={10}
                        />
                      </InputGroup>
                      {errors.email && (
                        <FormErrorMessage>
                          <Icon as={MdErrorOutline} mr={1} />
                          {errors.email}
                        </FormErrorMessage>
                      )}
                    </FormControl>
                  </MotionBox>
                </GridItem>
                
                {/* Phone field */}
                <GridItem>
                  <MotionBox variants={itemVariants}>
                    <FormControl>
                      <FormLabel 
                        htmlFor="phone"
                        fontSize="sm"
                        fontWeight="medium"
                        color={useColorModeValue("gray.700", "gray.300")}
                      >
                        Phone Number (Optional)
                      </FormLabel>
                      <InputGroup>
                        <InputLeftElement 
                          pointerEvents="none"
                        >
                          <PhoneIcon 
                            color={useColorModeValue('blue.500', 'blue.300')} 
                            boxSize={5} 
                          />
                          </InputLeftElement>
                          <Input 
                            id="phone" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            type="tel"
                            placeholder="Enter your phone number"
                            boxShadow="sm"  
                            bg={inputBg}
                            borderColor={useColorModeValue("gray.300", "gray.600")}
                            _hover={{
                              borderColor: useColorModeValue("blue.300", "blue.400")
                            }}
                            _focus={{
                              borderColor: useColorModeValue("blue.400", "blue.300"),
                              boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                            }}
                            pl={10}
                          />
                        </InputGroup>
                      </FormControl>
                    </MotionBox>
                  </GridItem>
                  
                  {/* Project Type field */}
                  <GridItem>
                    <MotionBox variants={itemVariants}>
                      <FormControl>
                        <FormLabel 
                          htmlFor="projectType"
                          fontSize="sm"
                          fontWeight="medium"
                          color={useColorModeValue("gray.700", "gray.300")}
                        >
                          Project Type
                        </FormLabel>
                        <Select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          placeholder="Select project type"
                          boxShadow="sm"  
                          bg={inputBg}
                          borderColor={useColorModeValue("gray.300", "gray.600")}
                          _hover={{
                            borderColor: useColorModeValue("blue.300", "blue.400")
                          }}
                          _focus={{
                            borderColor: useColorModeValue("blue.400", "blue.300"),
                            boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                          }}
                          icon={<MdOutlineBusinessCenter />}
                        >
                          {projectTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </Select>
                      </FormControl>
                    </MotionBox>
                  </GridItem>
                  
                  {/* Message field - spans full width */}
                  <GridItem colSpan={{ base: 1, md: 2 }}>
                    <MotionBox variants={itemVariants}>
                      <FormControl isRequired isInvalid={errors.message}>
                        <FormLabel 
                          htmlFor="message"
                          fontSize="sm"
                          fontWeight="medium"
                          color={useColorModeValue("gray.700", "gray.300")}
                        >
                          Your Message
                        </FormLabel>
                        <InputGroup>
                          <InputLeftElement 
                            pointerEvents="none"
                            h="full"
                            alignItems="flex-start"
                            pt={3}
                            pl={3}
                          >
                            <Icon 
                              as={MdSubject} 
                              color={useColorModeValue('blue.500', 'blue.300')} 
                              boxSize={5} 
                            />
                          </InputLeftElement>

                          <Textarea 
                            id="message" 
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your project or inquiry..."
                            boxShadow="sm"  
                            bg={inputBg}
                            borderColor={useColorModeValue("gray.300", "gray.600")}
                            _hover={{
                              borderColor: useColorModeValue("blue.300", "blue.400")
                            }}
                            _focus={{
                              borderColor: useColorModeValue("blue.400", "blue.300"),
                              boxShadow: `0 0 0 1px ${useColorModeValue("blue.400", "blue.300")}`
                            }}
                            pl={10}
                            minH="120px"
                            resize="vertical"
                          />
                        </InputGroup>
                        {errors.message && (
                          <FormErrorMessage>
                            <Icon as={MdErrorOutline} mr={1} />
                            {errors.message}
                          </FormErrorMessage>
                        )}
                      </FormControl>
                    </MotionBox>
                  </GridItem>
                  
                  {/* Newsletter subscription */}
                  <GridItem colSpan={{ base: 1, md: 2 }}>
                    <MotionBox variants={itemVariants}>
                      <Flex 
                        bg={useColorModeValue("blue.50", "blue.900")}
                        p={4}
                        borderRadius="md"
                        borderWidth="1px"
                        borderColor={useColorModeValue("blue.100", "blue.700")}
                        align="center"
                        justify="space-between"
                      >
                        <HStack spacing={3}>
                          <Circle
                            size="40px"
                            bg={useColorModeValue("blue.100", "blue.800")}
                            color={useColorModeValue("blue.500", "blue.300")}
                          >
                            <Icon as={MdOutlineInfo} boxSize={5} />
                          </Circle>
                          <Box>
                            <Text
                              fontWeight="medium"
                              color={useColorModeValue("gray.700", "gray.200")}
                              fontSize="sm"
                            >
                              Stay Updated
                            </Text>
                            <Text
                              fontSize="xs"
                              color={useColorModeValue("gray.600", "gray.400")}
                            >
                              Receive occasional updates about new projects and articles
                            </Text>
                          </Box>
                        </HStack>
                        <Checkbox
                          id="subscribe"
                          name="subscribe"
                          isChecked={formData.subscribe}
                          onChange={handleChange}
                          colorScheme="blue"
                          size="lg"
                        />
                      </Flex>
                    </MotionBox>
                  </GridItem>
                  
                  {/* Privacy notice */}
                  <GridItem colSpan={{ base: 1, md: 2 }}>
                    <MotionBox variants={itemVariants}>
                      <HStack 
                        spacing={2} 
                        color={useColorModeValue("gray.600", "gray.400")}
                        fontSize="xs"
                        mt={2}
                      >
                        <Icon as={MdLock} boxSize={4} />
                        <Text>
                          Your information is secure and will never be shared with third parties.
                        </Text>
                      </HStack>
                    </MotionBox>
                  </GridItem>
                  
                  {/* Submit button */}
                  <GridItem colSpan={{ base: 1, md: 2 }}>
                    <MotionBox
                      variants={buttonVariants}
                      whileHover="hover"
                      whileTap="tap"
                      display="flex"
                      justifyContent="center"
                      mt={4}
                    >
                      <Button
                        type="submit"
                        leftIcon={formSubmitted ? <MdOutlineCheckCircle /> : <MdSend />}
                        bgGradient={accentGradient}
                        size="lg"
                        fontWeight="bold"
                        colorScheme="blue"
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
                        isLoading={isSubmitting}
                        loadingText="Sending..."
                        isDisabled={formSubmitted}
                        width={{ base: "full", md: "auto" }}
                      >
                        {formSubmitted ? 'Message Sent!' : 'Send Message'}
                      </Button>
                    </MotionBox>
                  </GridItem>
                </Grid>
              </form>
            </MotionBox>
            
            {/* Form footer */}
            <MotionBox
              bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
              p={6}
              borderTopWidth="1px"
              borderColor={glassBorder}
              position="relative"
              zIndex="1"
              variants={itemVariants}
              textAlign="center"
            >
              <HStack spacing={4} justify="center">
                <Tooltip label="Typical response time: 24 hours" placement="top">
                  <Badge 
                    colorScheme="green" 
                    variant="subtle" 
                    px={3} 
                    py={1}
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                  >
                    <Icon as={MdOutlineCheckCircle} mr={1} />
                    Fast Response
                  </Badge>
                </Tooltip>
                
                <Tooltip label="Your data is encrypted and secure" placement="top">
                  <Badge 
                    colorScheme="blue" 
                    variant="subtle" 
                    px={3} 
                    py={1}
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                  >
                    <Icon as={MdLock} mr={1} />
                    Secure
                  </Badge>
                </Tooltip>
                
                <Tooltip label="No spam, ever" placement="top">
                  <Badge 
                    colorScheme="purple" 
                    variant="subtle" 
                    px={3} 
                    py={1}
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                  >
                    <Icon as={MdOutlineInfo} mr={1} />
                    No Spam
                  </Badge>
                </Tooltip>
              </HStack>
            </MotionBox>
          </MotionBox>
        </MotionBox>
      </Box>
    );
  };
  
  export default ContactForm;