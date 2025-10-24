import { 
  useColorModeValue, 
  Box, 
  Text, 
  Input, 
  Button, 
  VStack, 
  HStack, 
  Icon, 
  Flex, 
  Container,
  Circle,
  Badge,
  InputGroup,
  InputRightElement,
  useToast,
  Tooltip,
  Divider
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { 
  MdSend, 
  MdOutlineMarkEmailRead, 
  MdOutlineEmail, 
  MdOutlineNotifications,
  MdOutlineCheckCircle,
  MdOutlineLock
} from 'react-icons/md';
import { 
  FaCode, 
  FaLaptopCode, 
  FaNetworkWired, 
  FaRegLightbulb 
} from 'react-icons/fa';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionCircle = motion(Circle);
const MotionBadge = motion(Badge);

// Newsletter benefits
const newsletterBenefits = [
  { text: "Tech insights & tutorials", icon: FaCode },
  { text: "Project updates", icon: FaLaptopCode },
  { text: "Industry news", icon: FaNetworkWired },
  { text: "Entrepreneurship tips", icon: FaRegLightbulb }
];

const NewsletterSignup = (props) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Handle email input change
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic email validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      
      toast({
        title: "Subscribed!",
        description: "You've been added to the newsletter.",
        status: "success",
        duration: 5000,
        isClosable: true,
        position: "top-right"
      });
      
      // Reset form
      setEmail('');
      
      // Reset subscribed state after delay
      setTimeout(() => {
        setIsSubscribed(false);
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
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.85)", 
    "rgba(45, 55, 72, 0.85)"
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
  
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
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
  
  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  return (
    <Box
      bg={glassBg}
      backdropFilter="blur(10px)"
      borderWidth="1px"
      borderColor={glassBorder}
      borderRadius="xl"
      boxShadow="lg"
      w="100%"
      overflow="hidden"
      p="1px"
      position="relative"
      {...props}
      ref={ref}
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
        filter="blur(50px)"
        zIndex="0"
      />
      
      <Box
        position="absolute"
        bottom="-60px"
        left="-60px"
        width="150px"
        height="150px"
        borderRadius="full"
        bg="purple.500"
        opacity="0.1"
        filter="blur(40px)"
        zIndex="0"
      />
      
      <MotionBox
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        position="relative"
        zIndex="1"
      >
        <Flex 
          direction={{ base: "column", md: "row" }}
          bg={cardBg}
          borderRadius="lg"
          overflow="hidden"
          borderWidth="1px"
          borderColor={glassBorder}
        >
          {/* Left section - Newsletter info */}
          <MotionBox
            flex="1"
            p={{ base: 6, md: 8 }}
            bg={useColorModeValue("rgba(247, 250, 252, 0.8)", "rgba(26, 32, 44, 0.6)")}
            variants={itemVariants}
          >
            <VStack spacing={4} align="start">
              <HStack>
                <MotionCircle
                  size="40px"
                  bg={useColorModeValue("blue.50", "blue.900")}
                  color={useColorModeValue("blue.500", "blue.300")}
                  variants={circleVariants}
                  animate={floatAnimation}
                >
                  <Icon as={MdOutlineNotifications} boxSize={5} />
                </MotionCircle>
                
                <MotionText  
                  fontSize="2xl" 
                  fontWeight="600"
                  bgGradient={accentGradient}
                  bgClip="text"
                  variants={itemVariants}
                >
                  Stay Updated
                </MotionText>
              </HStack>
              
              <MotionText
                fontSize="md"
                color={useColorModeValue("gray.600", "gray.300")}
                variants={itemVariants}
              >
                Subscribe to my newsletter for the latest insights, tutorials, and project updates. No spam, just valuable content delivered to your inbox.
              </MotionText>
              
              <Divider borderColor={glassBorder} my={2} />
              
              <MotionText
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue("gray.700", "gray.200")}
                variants={itemVariants}
              >
                You'll receive:
              </MotionText>
              
              <VStack align="start" spacing={2}>
                {newsletterBenefits.map((benefit, index) => (
                  <MotionFlex
                    key={index}
                    align="center"
                    variants={itemVariants}
                    custom={index}
                  >
                    <Circle
                      size="24px"
                      bg={useColorModeValue("blue.50", "blue.900")}
                      color={useColorModeValue("blue.500", "blue.300")}
                      mr={2}
                    >
                      <Icon as={benefit.icon} boxSize={3} />
                    </Circle>
                    <Text
                      fontSize="sm"
                      color={useColorModeValue("gray.600", "gray.300")}
                    >
                      {benefit.text}
                    </Text>
                  </MotionFlex>
                ))}
              </VStack>
              
              <HStack mt={2}>
                <Icon 
                  as={MdOutlineLock} 
                  color={useColorModeValue("gray.500", "gray.400")} 
                  boxSize={4} 
                />
                <Text
                  fontSize="xs"
                  color={useColorModeValue("gray.500", "gray.400")}
                >
                  Your information is secure. Unsubscribe anytime.
                </Text>
              </HStack>
            </VStack>
          </MotionBox>
          
          {/* Right section - Subscription form */}
          <MotionBox
            flex="1"
            p={{ base: 6, md: 8 }}
            display="flex"
            flexDirection="column"
            justifyContent="center"
            variants={itemVariants}
          >
            <VStack spacing={6} align="center" width="full">
              <MotionBadge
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
                Join the Community
              </MotionBadge>
              
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <VStack spacing={4} width="full">
                  <InputGroup size="lg">
                    <Input 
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
                      py={6} 
                      rounded="full"
                      pr="4.5rem"
                      value={email}
                      onChange={handleEmailChange}
                      type="email"
                      required
                    />
                    <InputRightElement width="4.5rem" h="full">
                      <Icon 
                        as={MdOutlineEmail} 
                        color={useColorModeValue("blue.500", "blue.300")} 
                        boxSize={5} 
                      />
                    </InputRightElement>
                  </InputGroup>
                  
                  <MotionBox
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    width="full"
                  >
                    <Button 
                      type="submit"
                      leftIcon={isSubscribed ? <MdOutlineCheckCircle /> : <MdSend />}
                      bgGradient={accentGradient}
                      colorScheme="blue"
                      size="lg"
                      fontWeight="bold"
                      px={8}
                      py={6}
                      rounded="full"
                      boxShadow="md"
                      _hover={{
                        bgGradient: accentGradient,
                        opacity: 0.9,
                        transform: 'translateY(-2px)',
                        boxShadow: 'lg'
                      }}
                      width="full"
                      isLoading={isSubmitting}
                      loadingText="Subscribing..."
                      isDisabled={isSubscribed}
                    >
                      {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                    </Button>
                  </MotionBox>
                </VStack>
              </form>
              
              <HStack spacing={4} mt={2}>
                <Tooltip label="Weekly updates" placement="top">
                  <Badge 
                    colorScheme="blue" 
                    variant="subtle" 
                    px={3}
                    py={1}
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                  >
                    <Icon as={MdOutlineMarkEmailRead} mr={1} boxSize={3} />
                    Weekly
                  </Badge>
                </Tooltip>
                
                <Tooltip label="No spam, ever" placement="top">
                  <Badge 
                    colorScheme="green" 
                    variant="subtle" 
                    px={3} 
                    py={1}
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                  >
                    <Icon as={MdOutlineLock} mr={1} boxSize={3} />
                    No Spam
                  </Badge>
                </Tooltip>
                
                <Tooltip label="Unsubscribe anytime" placement="top">
                  <Badge 
                    colorScheme="purple" 
                    variant="subtle" 
                    px={3} 
                    py={1}
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                  >
                    <Icon as={MdOutlineCheckCircle} mr={1} boxSize={3} />
                    Easy Opt-out
                  </Badge>
                </Tooltip>
              </HStack>
            </VStack>
          </MotionBox>
        </Flex>
      </MotionBox>
    </Box>
  );
};

export default NewsletterSignup;