import { useState, useEffect, useRef } from 'react';
import {
  Box,
  Text,
  VStack,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  useColorModeValue,
  Heading,
  Badge,
  Flex,
  Icon,
  Container,
  HStack,
  Button,
  Divider,
  useBreakpointValue,
  chakra,
  Tooltip,
  Link
} from '@chakra-ui/react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  AiFillPlusCircle, 
  AiFillMinusCircle 
} from 'react-icons/ai';
import { 
  FaCode, 
  FaLaptopCode, 
  FaBusinessTime, 
  FaNetworkWired,
  FaQuestion,
  FaRegLightbulb
} from 'react-icons/fa';
import { 
  MdOutlineContactSupport, 
  MdArrowOutward, 
  MdOutlineQuestionAnswer 
} from 'react-icons/md';
import { Link as RouterLink } from 'react-router-dom';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionButton = motion(Button);
const MotionBadge = motion(Badge);
const MotionAccordionItem = motion(AccordionItem);

// FAQ data with categories
const faqs = [
  {
    question: "What services do you offer as a software developer and entrepreneur?",
    answer: "I offer a range of services including custom software development, technical consulting, startup mentoring, and product strategy. My expertise spans from full-stack development to business growth strategies.",
    category: "services",
    icon: FaLaptopCode
  },
  {
    question: "How do you approach new projects?",
    answer: "I start with a thorough discovery phase to understand your needs and goals. Then, I develop a detailed project plan, focusing on agile methodologies to ensure flexibility and continuous delivery of value throughout the development process.",
    category: "process",
    icon: FaRegLightbulb
  },
  {
    question: "Can you help with both technical and business aspects of a project?",
    answer: "Absolutely! My background as both a software developer and entrepreneur allows me to provide insights on technical implementation as well as business strategy, market fit, and scalability.",
    category: "expertise",
    icon: FaBusinessTime
  },
  {
    question: "What technologies do you specialize in?",
    answer: "I specialize in modern web and mobile technologies, including React, Node.js, Python, and cloud platforms like AWS and Google Cloud. I'm always learning and adapting to new technologies to stay at the forefront of the industry.",
    category: "technical",
    icon: FaCode
  },
  {
    question: "How do you ensure the success of startup projects?",
    answer: "I focus on lean startup principles, rapid prototyping, and data-driven decision making. I help startups validate their ideas quickly, build MVPs, and iterate based on user feedback to achieve product-market fit.",
    category: "business",
    icon: FaNetworkWired
  },
];

// Category colors mapping
const categoryColors = {
  services: "blue",
  process: "purple",
  expertise: "cyan",
  technical: "green",
  business: "orange"
};

// Enhanced FAQ Item with glassmorphic design
const FAQItem = ({ faq, index, expandedIndex, setExpandedIndex }) => {
  const isExpanded = expandedIndex === index;
  const toggleAccordion = () => {
    setExpandedIndex(isExpanded ? -1 : index);
  };
  
  // Glassmorphic styles
  const itemBg = useColorModeValue(
    "rgba(255, 255, 255, 0.7)", 
    "rgba(26, 32, 44, 0.7)"
  );
  const expandedBg = useColorModeValue(
    "rgba(255, 255, 255, 0.9)", 
    "rgba(26, 32, 44, 0.9)"
  );
  const borderColor = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  const categoryColor = categoryColors[faq.category] || "gray";
  
  return (
    <MotionAccordionItem
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="lg"
      mb={4}
      bg={isExpanded ? expandedBg : itemBg}
      backdropFilter="blur(10px)"
      boxShadow={isExpanded ? "lg" : "sm"}
      overflow="hidden"
      transition="all 0.3s ease"
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: 0.5,
          delay: index * 0.1
        }
      }}
      layout
    >
      <AccordionButton
        onClick={toggleAccordion}
        _expanded={{ 
          bg: "none"
        }}
        _hover={{ 
          bg: useColorModeValue("rgba(255, 255, 255, 0.5)", "rgba(255, 255, 255, 0.05)")
        }}
        borderRadius="lg"
        p={5}
        alignItems="center"
      >
        <Flex width="100%" alignItems="flex-start">
          <Flex 
            minWidth="40px" 
            height="40px" 
            borderRadius="full" 
            bg={useColorModeValue(`${categoryColor}.100`, `${categoryColor}.900`)}
            color={useColorModeValue(`${categoryColor}.500`, `${categoryColor}.200`)}
            justify="center"
            align="center"
            mr={4}
            boxShadow="sm"
          >
            <Icon as={faq.icon || FaQuestion} boxSize={5} />
          </Flex>
          
          <Box flex="1" textAlign="left">
            <Text 
              fontWeight="600"
              fontSize="lg"
              color={useColorModeValue('gray.700', 'gray.100')}
            >
              {faq.question}
            </Text>
            
            <Badge
              colorScheme={categoryColor}
              variant="subtle"
              mt={1}
              fontSize="xs"
              textTransform="capitalize"
            >
              {faq.category}
            </Badge>
          </Box>
          
          <AccordionIcon 
            as={isExpanded ? AiFillMinusCircle : AiFillPlusCircle}
            boxSize={6}
            color={useColorModeValue(`${categoryColor}.500`, `${categoryColor}.300`)}
            ml={2}
          />
        </Flex>
      </AccordionButton>
      
      <AnimatePresence>
        {isExpanded && (
          <MotionBox
            initial={{ opacity: 0, height: 0 }}
            animate={{ 
              opacity: 1, 
              height: "auto",
              transition: { duration: 0.3 }
            }}
            exit={{ 
              opacity: 0, 
              height: 0,
              transition: { duration: 0.2 }
            }}
            overflow="hidden"
          >
            <AccordionPanel
              pb={6}
              pl={16}
              pr={6}
            >
              <MotionText 
                color={useColorModeValue('gray.600', 'gray.300')}
                fontWeight="400"
                lineHeight="tall"
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  transition: { duration: 0.3, delay: 0.1 }
                }}
              >
                {faq.answer}
              </MotionText>
            </AccordionPanel>
          </MotionBox>
        )}
      </AnimatePresence>
    </MotionAccordionItem>
  );
};

// Main FAQ component with glassmorphic design
const FAQ = () => {
  const [expandedIndex, setExpandedIndex] = useState(-1);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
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
              {/* <MotionBadge 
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
                Knowledge Base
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
                Knowledge Base
              </Text>
              
              <MotionHeading
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                textAlign="center"
                bgGradient={accentGradient}
                bgClip="text"
                variants={itemVariants}
              >
                Frequently Asked Questions
              </MotionHeading>
              
              <MotionText
                fontSize="md"
                textAlign="center"
                color={useColorModeValue("gray.600", "gray.400")}
                maxW="2xl"
                mt={2}
                variants={itemVariants}
              >
                Common questions about my services, expertise, and approach to software development and entrepreneurship.
              </MotionText>
            </VStack>
          </MotionBox>
          
          {/* Category filters */}
          <MotionBox
            variants={itemVariants}
            mb={6}
          >
            <Flex 
              justify="center" 
              wrap="wrap" 
              gap={3}
            >
              {Object.entries(categoryColors).map(([category, color]) => (
                <Tooltip 
                  key={category} 
                  label={`${category.charAt(0).toUpperCase() + category.slice(1)} questions`}
                >
                  <Badge
                    colorScheme={color}
                    px={3}
                    py={1}
                    borderRadius="full"
                    textTransform="capitalize"
                    cursor="pointer"
                    boxShadow="sm"
                    _hover={{ 
                      transform: 'translateY(-2px)',
                      boxShadow: 'md'
                    }}
                    transition="all 0.2s"
                  >
                    {category}
                  </Badge>
                </Tooltip>
              ))}
            </Flex>
          </MotionBox>
          
          {/* FAQ accordion */}
          <MotionBox
            variants={itemVariants}
            px={{ base: 2, md: 4 }}
          >
            <Accordion allowToggle index={expandedIndex}>
              {faqs.map((faq, index) => (
                <FAQItem 
                  key={index} 
                  faq={faq} 
                  index={index}
                  expandedIndex={expandedIndex}
                  setExpandedIndex={setExpandedIndex}
                />
              ))}
            </Accordion>
          </MotionBox>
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
            justify="center"
            gap={4}
          >
            <Icon 
              as={MdOutlineQuestionAnswer} 
              boxSize={6} 
              color={useColorModeValue("blue.500", "blue.300")} 
            />
            
            <Text
              fontSize="md"
              color={useColorModeValue("gray.600", "gray.400")}
              textAlign="center"
            >
              Have a question that's not answered here?
            </Text>
            
            <MotionButton
              as={RouterLink}
              to="/contact"
              rightIcon={<MdArrowOutward />}
              colorScheme="blue"
              variant="solid"
              size="md"
              borderRadius="full"
              bgGradient={accentGradient}
              _hover={{
                bgGradient: accentGradient,
                opacity: 0.9,
                transform: 'translateY(-2px)',
                boxShadow: 'lg'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ask Me Directly
            </MotionButton>
          </Flex>
        </MotionBox>
      </MotionBox>
      
      {/* Additional resources section */}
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
            <VStack align="start" spacing={0}>
              <Text
                fontSize="md"
                fontWeight="600"
                color={useColorModeValue("gray.700", "gray.200")}
              >
                Need more information?
              </Text>
              <Text
                fontSize="sm"
                color={useColorModeValue("gray.600", "gray.400")}
              >
                Check out my blog for in-depth articles on these topics.
              </Text>
            </VStack>
          </HStack>
          
          <MotionButton
            as={RouterLink}
            to="/blog"
            variant="outline"
            size="sm"
            borderRadius="full"
            borderColor={useColorModeValue("purple.400", "purple.300")}
            color={useColorModeValue("purple.600", "purple.300")}
            _hover={{
              bg: useColorModeValue("purple.50", "rgba(159, 122, 234, 0.1)"),
              transform: 'translateY(-2px)',
            }}
            rightIcon={<MdArrowOutward />}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Browse Articles
          </MotionButton>
        </Flex>
      </MotionBox>
    </Box>
  );
};

export default FAQ;
