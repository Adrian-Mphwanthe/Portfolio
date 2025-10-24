import { useState, useEffect, useRef } from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  UnorderedList, 
  OrderedList, 
  ListItem, 
  Code, 
  Divider, 
  VStack,
  HStack,
  Icon, 
  useColorModeValue,
  Container,
  Flex,
  Button,
  Tooltip,
  chakra,
  Badge,
  Link,
  Circle,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton
} from '@chakra-ui/react';
import { motion, useAnimation, useScroll } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ReactMarkdown from 'react-markdown';
import { 
  FaCircle, 
  FaFileAlt,
  FaShare,
  FaRegBookmark, 
  FaRegThumbsUp, 
  FaRegComment, 
  FaTwitter, 
  FaLinkedin, 
  FaFacebook,
  FaGithub,
  FaLink,
  FaRegCopy,
  FaCode
} from 'react-icons/fa';
import { 
  MdOutlineContentCopy, 
  MdOutlineLightbulb,
  MdOutlineCode,
  MdOutlineLink,
  MdOutlineBookmark,
  MdCheck
} from 'react-icons/md';


// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionDivider = motion(Divider);

// Custom styled components for markdown
const StyledPre = chakra('pre', {
  baseStyle: {
    position: 'relative',
    borderRadius: 'md',
    overflow: 'hidden',
    my: 4,
  },
});

const BlogPostContent = ({ post }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const [headings, setHeadings] = useState([]);
  const [activeHeading, setActiveHeading] = useState('');
  const [copied, setCopied] = useState(false);
  const contentRef = useRef(null);
  const { scrollYProgress } = useScroll({ 
    target: contentRef,
    offset: ["start start", "end end"]
  });
  
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  // Extract headings from content for table of contents
  useEffect(() => {
    if (post.content) {
      const headingRegex = /^(#{1,3})\s+(.+)$/gm;
      const matches = [...post.content.matchAll(headingRegex)];
      
      const extractedHeadings = matches.map((match, index) => {
        const level = match[1].length;
        const text = match[2];
        const id = text.toLowerCase().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-');
        
        return { id, text, level };
      });
      
      setHeadings(extractedHeadings);
    }
  }, [post.content]);
  
  // Animate when in view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  // Handle scroll spy for table of contents
  useEffect(() => {
    const handleScroll = () => {
      if (headings.length === 0 || !contentRef.current) return;
      
      const headingElements = headings.map(h => 
        document.getElementById(h.id)
      ).filter(Boolean);
      
      if (headingElements.length === 0) return;
      
      // Find the heading that's currently in view
      const scrollPosition = window.scrollY + 100; // Offset for better UX
      
      for (let i = headingElements.length - 1; i >= 0; i--) {
        const current = headingElements[i];
        if (current.offsetTop <= scrollPosition) {
          setActiveHeading(current.id);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);
  
  // Copy code to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
  
  // Custom markdown components with enhanced styling
  const components = {
    h1: ({ node, ...props }) => {
      const id = props.children.toString().toLowerCase().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-');
      return (
        <MotionHeading
          as="h1"
          id={id}
          fontSize={{ base: "2xl", md: "3xl" }}
          fontWeight="700"
          mt={10}
          mb={4}
          color={useColorModeValue("gray.800", "white")}
          bgGradient={accentGradient}
          bgClip="text"
          position="relative"
          _before={{
            content: '""',
            position: "absolute",
            bottom: "-8px",
            left: "0",
            width: "40px",
            height: "4px",
            bgGradient: accentGradient,
            borderRadius: "full"
          }}
          variants={itemVariants}
          {...props}
        />
      );
    },
    
    h2: ({ node, ...props }) => {
      const id = props.children.toString().toLowerCase().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-');
      return (
        <MotionHeading
          as="h2"
          id={id}
          fontSize={{ base: "xl", md: "2xl" }}
          fontWeight="600"
          mt={8}
          mb={3}
          color={useColorModeValue("gray.700", "gray.100")}
          position="relative"
          _before={{
            content: '""',
            position: "absolute",
            bottom: "-6px",
            left: "0",
            width: "30px",
            height: "3px",
            bg: useColorModeValue("blue.500", "blue.400"),
            borderRadius: "full"
          }}
          variants={itemVariants}
          {...props}
        />
      );
    },
    
    h3: ({ node, ...props }) => {
      const id = props.children.toString().toLowerCase().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-');
      return (
        <MotionHeading
          as="h3"
          id={id}
          fontSize={{ base: "lg", md: "xl" }}
          fontWeight="600"
          mt={6}
          mb={2}
          color={useColorModeValue("gray.700", "gray.200")}
          variants={itemVariants}
          {...props}
        />
      );
    },
    
    p: ({ node, ...props }) => (
      <MotionText
        fontSize={{ base: "md", md: "lg" }}
        fontWeight="400"
        lineHeight="tall"
        mt={2}
        mb={6}
        color={useColorModeValue("gray.700", "gray.300")}
        variants={itemVariants}
        {...props}
      />
    ),
    
    ul: ({ node, ...props }) => (
      <UnorderedList
        spacing={2}
        pl={4}
        my={4}
        styleType="none"
        {...props}
      />
    ),
    
    ol: ({ node, ...props }) => (
      <OrderedList
        spacing={2}
        pl={4}
        my={4}
        {...props}
      />
    ),
    
    li: ({ node, ...props }) => (
      <ListItem
        display="flex"
        alignItems="flex-start"
        fontSize={{ base: "md", md: "lg" }}
        color={useColorModeValue("gray.700", "gray.300")}
        mb={2}
        {...props}
      >
        <Box mr={2} mt={1.5}>
          <Icon 
            as={FaCircle} 
            boxSize={2} 
            color={useColorModeValue("blue.500", "blue.400")} 
          />
        </Box>
        <Box>{props.children}</Box>
      </ListItem>
    ),
    
    code: ({ node, inline, className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || '');
      const language = match ? match[1] : '';
      
      if (inline) {
        return (
          <Code
            px={2}
            py={0.5}
            borderRadius="md"
            fontSize="sm"
            bg={useColorModeValue("blue.50", "blue.900")}
            color={useColorModeValue("blue.700", "blue.200")}
            fontFamily="monospace"
            {...props}
          >
            {children}
          </Code>
        );
      }
      
      return (
        <StyledPre
          bg={useColorModeValue("gray.50", "gray.800")}
          borderWidth="1px"
          borderColor={useColorModeValue("gray.200", "gray.700")}
          boxShadow="md"
          borderRadius="md"
          overflow="hidden"
          position="relative"
          mb={6}
        >
          <Flex
            justify="space-between"
            align="center"
            bg={useColorModeValue("gray.100", "gray.700")}
            px={4}
            py={2}
            borderBottomWidth="1px"
            borderBottomColor={useColorModeValue("gray.200", "gray.600")}
          >
            <HStack>
              <Icon as={FaCode} color={useColorModeValue("blue.500", "blue.300")} />
              <Text fontSize="xs" fontWeight="medium" textTransform="uppercase">
                {language || 'Code'}
              </Text>
            </HStack>
            
            <Tooltip
              label={copied ? "Copied!" : "Copy to clipboard"}
              placement="top"
              hasArrow
            >
              <Button
                size="xs"
                variant="ghost"
                onClick={() => copyToClipboard(children)}
                leftIcon={copied ? <MdCheck /> : <MdOutlineContentCopy />}
                color={copied ? "green.500" : useColorModeValue("gray.600", "gray.400")}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
            </Tooltip>
          </Flex>
          
          <Box
            p={4}
            overflowX="auto"
            fontSize="sm"
            fontFamily="monospace"
            whiteSpace="pre"
            color={useColorModeValue("gray.800", "gray.200")}
          >
            {children}
          </Box>
        </StyledPre>
      );
    },
    
    hr: () => (
      <MotionDivider
        my={8}
        borderColor={useColorModeValue("gray.200", "gray.700")}
        variants={itemVariants}
      />
    ),
    
    a: ({ node, ...props }) => (
      <Link
        color={useColorModeValue("blue.600", "blue.300")}
        fontWeight="medium"
        textDecoration="none"
        position="relative"
        _hover={{
          textDecoration: "none",
          _after: {
            width: "100%"
          }
        }}
        _after={{
          content: '""',
          position: "absolute",
          bottom: "1px",
          left: "0",
          width: "0%",
          height: "1px",
          bg: useColorModeValue("blue.600", "blue.300"),
          transition: "width 0.3s ease"
        }}
        isExternal={props.href.startsWith('http')}
        {...props}
      />
    ),
    
    blockquote: ({ node, ...props }) => (
      <Box
        borderLeftWidth="4px"
        borderLeftColor={useColorModeValue("blue.500", "blue.400")}
        pl={4}
        py={2}
        my={6}
        bg={useColorModeValue("blue.50", "blue.900")}
        borderRadius="md"
        boxShadow="sm"
        {...props}
      >
        <Text
          fontStyle="italic"
          color={useColorModeValue("gray.700", "gray.300")}
          fontSize={{ base: "md", md: "lg" }}
        >
          {props.children}
        </Text>
      </Box>
    ),
  };

  // Table of Contents component
  const TableOfContents = () => (
    <Box
      position="sticky"
      top="100px"
      display={{ base: "none", lg: "block" }}
      width="250px"
      // ml={4}
    >
      <Box
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="md"
        p={4}
      >
        <HStack mb={4} spacing={3}>
          <Icon as={FaFileAlt} boxSize={5} color={useColorModeValue("blue.500", "blue.300")} />
          <Text fontWeight="600" fontSize="md">Table of Contents</Text>
        </HStack>
        
        <VStack align="start" spacing={2} mt={4}>
          {headings.map((heading, index) => (
            <Link
              key={index}
              href={`#${heading.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              width="100%"
              pl={heading.level > 1 ? (heading.level - 1) * 4 : 0}
              py={1}
              px={2}
              borderRadius="md"
              fontSize="sm"
              fontWeight={activeHeading === heading.id ? "600" : "400"}
              color={activeHeading === heading.id 
                ? useColorModeValue("blue.600", "blue.300") 
                : useColorModeValue("gray.700", "gray.300")}
              bg={activeHeading === heading.id 
                ? useColorModeValue("blue.50", "blue.900") 
                : "transparent"}
              _hover={{
                bg: useColorModeValue("gray.100", "gray.700"),
                color: useColorModeValue("blue.600", "blue.300")
              }}
              transition="all 0.2s"
            >
              {heading.text}
            </Link>
          ))}
        </VStack>
        
        <MotionBox
          height="4px"
          bg={useColorModeValue("gray.100", "gray.700")}
          borderRadius="full"
          mt={4}
          overflow="hidden"
        >
          <MotionBox
            height="100%"
            bgGradient={accentGradient}
            style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
          />
        </MotionBox>
      </Box>
      
      <Box
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={glassBorder}
        overflow="hidden"
        boxShadow="md"
        p={4}
        mt={4}
      >
        <HStack mb={3} spacing={3}>
          <Icon as={MdOutlineLightbulb} boxSize={5} color={useColorModeValue("purple.500", "purple.300")} />
          <Text fontWeight="600" fontSize="md">Quick Links</Text>
        </HStack>
        
        <VStack align="start" spacing={3}>
          <HStack
            as={Link}
            href="#"
            spacing={2}
            fontSize="sm"
            color={useColorModeValue("gray.700", "gray.300")}
            _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
          >
            <Icon as={FaGithub} />
            <Text>Related GitHub Repo</Text>
          </HStack>
          
          <HStack
            as={Link}
            href="#"
            spacing={2}
            fontSize="sm"
            color={useColorModeValue("gray.700", "gray.300")}
            _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
          >
            <Icon as={MdOutlineCode} />
            <Text>Code Examples</Text>
          </HStack>
          
          <HStack
            as={Link}
            href="#"
            spacing={2}
            fontSize="sm"
            color={useColorModeValue("gray.700", "gray.300")}
            _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
          >
            <Icon as={MdOutlineLink} />
            <Text>Related Articles</Text>
          </HStack>
          
          <HStack
            as={Button}
            variant="ghost"
            size="sm"
            leftIcon={<MdOutlineBookmark />}
            justifyContent="flex-start"
            color={useColorModeValue("gray.700", "gray.300")}
            _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
            px={0}
          >
            <Text>Save for Later</Text>
          </HStack>
        </VStack>
      </Box>
    </Box>
  );
  
  // Mobile Table of Contents Drawer
  const MobileTableOfContents = () => (
    <>
      {/* <Button
        position={"sticky"}
        bottom="20px"
        right="20px"
        zIndex="100"
        colorScheme="blue"
        borderRadius="full"
        boxShadow="lg"
        onClick={onOpen}
        display={{ base: "flex", lg: "none" }}
        size="md"
        width="50px"
        height="50px"
        p={0}
      >
        <Icon as={FaFileAlt} boxSize={6} />
      </Button> */}

      <Button
        position={"sticky"}
        bottom={64}
        right={6}
        zIndex="100"
        colorScheme="blue"
        borderRadius="full"
        boxShadow="lg"
        onClick={onOpen}
        display={{ base: "flex", lg: "none" }}
        size="md"
        width="50px"
        height="50px"
        p={0}
        mt={-12}
      >
        <Icon as={FaFileAlt} boxSize={6} />
      </Button>
      
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="xs">
        <DrawerOverlay backdropFilter="blur(4px)" />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader borderBottomWidth="1px">
            <HStack spacing={3}>
              <Icon as={FaFileAlt} boxSize={5} color={useColorModeValue("blue.500", "blue.300")} />
              <Text>Table of Contents</Text>
            </HStack>
          </DrawerHeader>
          
          <DrawerBody>
            <VStack align="start" spacing={2} mt={4}>
              {headings.map((heading, index) => (
                <Link
                  key={index}
                  href={`#${heading.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }}
                  width="100%"
                  pl={heading.level > 1 ? (heading.level - 1) * 4 : 0}
                  py={1}
                  px={2}
                  borderRadius="md"
                  fontSize="sm"
                  fontWeight={activeHeading === heading.id ? "600" : "400"}
                  color={activeHeading === heading.id 
                    ? useColorModeValue("blue.600", "blue.300") 
                    : useColorModeValue("gray.700", "gray.300")}
                  bg={activeHeading === heading.id 
                    ? useColorModeValue("blue.50", "blue.900") 
                    : "transparent"}
                  _hover={{
                    bg: useColorModeValue("gray.100", "gray.700"),
                    color: useColorModeValue("blue.600", "blue.300")
                  }}
                  transition="all 0.2s"
                >
                  {heading.text}
                </Link>
              ))}
            </VStack>
            
            <Divider my={4} />
            
            <VStack align="start" spacing={3}>
              <Text fontWeight="600" fontSize="md" mb={2}>Quick Links</Text>
              
              <HStack
                as={Link}
                href="#"
                spacing={2}
                fontSize="sm"
                color={useColorModeValue("gray.700", "gray.300")}
                _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
              >
                <Icon as={FaGithub} />
                <Text>Related GitHub Repo</Text>
              </HStack>
              
              <HStack
                as={Link}
                href="#"
                spacing={2}
                fontSize="sm"
                color={useColorModeValue("gray.700", "gray.300")}
                _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
              >
                <Icon as={MdOutlineCode} />
                <Text>Code Examples</Text>
              </HStack>
              
              <HStack
                as={Link}
                href="#"
                spacing={2}
                fontSize="sm"
                color={useColorModeValue("gray.700", "gray.300")}
                _hover={{ color: useColorModeValue("purple.600", "purple.300") }}
              >
                <Icon as={MdOutlineLink} />
                <Text>Related Articles</Text>
              </HStack>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );

  return (
    <Box w="100%" >
      <MotionBox
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        <Flex direction={{ base: "column", lg: "row" }} gap={4}>
          {/* Main Content */}
          <MotionBox
            ref={contentRef}
            bg={glassBg}
            backdropFilter="blur(10px)"
            borderRadius="xl"
            borderWidth="1px"
            borderColor={glassBorder}
            overflow="hidden"
            boxShadow="lg"
            position="relative"
            variants={itemVariants}
            flex="1"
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
              opacity="0.05"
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
              opacity="0.05"
              filter="blur(60px)"
              zIndex="0"
            />
            
            {/* Content */}
            <Box p={{ base: 6, md: 8 }} position="relative" zIndex="1">
              <ReactMarkdown components={components}>
                {post.content}
              </ReactMarkdown>
              
              {/* Article Footer */}
              <MotionDivider
                my={8}
                borderColor={useColorModeValue("gray.200", "gray.700")}
                variants={itemVariants}
              />
              
              <MotionFlex
                justify="space-between"
                align="center"
                wrap="wrap"
                gap={4}
                variants={itemVariants}
              >
                {/* Tags */}
                <HStack spacing={2} wrap="wrap">
                  {post.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      px={3}
                      py={1}
                      borderRadius="full"
                      bg={useColorModeValue("gray.100", "gray.700")}
                      color={useColorModeValue("gray.700", "gray.300")}
                      fontWeight="medium"
                      _hover={{
                        bg: useColorModeValue("gray.200", "gray.600"),
                        transform: 'translateY(-1px)'
                      }}
                      cursor="pointer"
                      transition="all 0.2s"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </HStack>
                
                {/* Social Actions */}
                <HStack spacing={4}>
                  <Tooltip label="Like this article" placement="top">
                    <Button
                      leftIcon={<FaRegThumbsUp />}
                      variant="ghost"
                      size="sm"
                      color={useColorModeValue("gray.600", "gray.400")}
                      _hover={{
                        color: useColorModeValue("blue.600", "blue.300"),
                        bg: useColorModeValue("blue.50", "blue.900")
                      }}
                    >
                      Like
                    </Button>
                  </Tooltip>
                  
                  <Tooltip label="Share this article" placement="top">
                    <Button
                      leftIcon={<FaShare />}
                      variant="ghost"
                      size="sm"
                      color={useColorModeValue("gray.600", "gray.400")}
                      _hover={{
                        color: useColorModeValue("green.600", "green.300"),
                        bg: useColorModeValue("green.50", "green.900")
                      }}
                    >
                      Share
                    </Button>
                  </Tooltip>
                  
                  <Tooltip label="Comment on this article" placement="top">
                    <Button
                      leftIcon={<FaRegComment />}
                      variant="ghost"
                      size="sm"
                      color={useColorModeValue("gray.600", "gray.400")}
                      _hover={{
                        color: useColorModeValue("purple.600", "purple.300"),
                        bg: useColorModeValue("purple.50", "purple.900")
                      }}
                    >
                      Comment
                    </Button>
                  </Tooltip>
                </HStack>
              </MotionFlex>
            </Box>
          </MotionBox>
          
          {/* Table of Contents Sidebar */}
          <TableOfContents />
        </Flex>
        
        {/* Mobile Table of Contents */}
        <MobileTableOfContents />
      </MotionBox>
    </Box>
  );
};

export default BlogPostContent;