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
  useColorModeValue,
  Container,
  chakra,
  Icon,
  Circle,
  Flex,
  Badge,
  Link,
  useTheme,
  HStack
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ReactMarkdown from 'react-markdown';
import { 
  FaCircle, 
  FaExternalLinkAlt, 
  FaQuoteLeft, 
  FaCheckCircle, 
  FaArrowRight 
} from 'react-icons/fa';
import { MdCode, MdLink, MdFormatListBulleted } from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionFlex = motion(Flex);

// Custom styled components for markdown
const StyledHeading1 = chakra(MotionHeading, {
  baseStyle: {
    position: "relative",
    paddingBottom: "16px",
    marginBottom: "24px",
    _after: {
      content: '""',
      position: "absolute",
      bottom: "0",
      left: "0",
      width: "80px",
      height: "4px",
      borderRadius: "full"
    }
  }
});

const StyledHeading2 = chakra(MotionHeading, {
  baseStyle: {
    position: "relative",
    paddingLeft: "16px",
    _before: {
      content: '""',
      position: "absolute",
      left: "0",
      top: "0",
      bottom: "0",
      width: "4px",
      borderRadius: "full"
    }
  }
});

const StyledHeading3 = chakra(MotionHeading, {
  baseStyle: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center"
  }
});

const StyledParagraph = chakra(MotionText, {
  baseStyle: {
    position: "relative",
    transition: "all 0.3s ease"
  }
});

const StyledListItem = chakra(ListItem, {
  baseStyle: {
    position: "relative",
    transition: "all 0.2s ease",
    _hover: {
      transform: "translateX(2px)"
    }
  }
});

const StyledCode = chakra(Code, {
  baseStyle: {
    position: "relative",
    fontFamily: "monospace",
    transition: "all 0.2s ease",
    _hover: {
      transform: "translateY(-1px)",
      boxShadow: "sm"
    }
  }
});

// Custom markdown components with world-class styling
const MarkdownComponents = {
  h1: (props) => {
    const theme = useTheme();
    const gradientStart = useColorModeValue("blue.600", "blue.400");
    const gradientEnd = useColorModeValue("purple.600", "purple.400");
    
    return (
      <StyledHeading1 
        as="h1" 
        fontWeight="800" 
        fontSize={{ base: "2xl", md: "3xl" }}
        letterSpacing="tight"
        my={8}
        color={useColorModeValue("gray.800", "white")}
        bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`}
        bgClip="text"
        _after={{
          bgGradient: `linear(to-r, ${gradientStart}, ${gradientEnd})`,
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" }
        }}
        {...props} 
      >
        <HStack spacing={3} mb={2}>
          <Circle
            size="32px"
            bg={useColorModeValue("blue.50", "blue.900")}
            color={useColorModeValue("blue.600", "blue.300")}
            boxShadow="sm"
            borderWidth="1px"
            borderColor={useColorModeValue("blue.100", "blue.700")}
          >
            <Icon as={MdFormatListBulleted} boxSize={4} />
          </Circle>
          <Badge
            colorScheme="blue"
            variant="subtle"
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="wider"
            px={2}
            py={1}
            borderRadius="full"
          >
            Project Details
          </Badge>
        </HStack>
        {props.children}
      </StyledHeading1>
    );
  },
  
  h2: (props) => {
    const borderColor = useColorModeValue("blue.500", "blue.300");
    
    return (
      <StyledHeading2 
        as="h2" 
        fontWeight="700" 
        fontSize={{ base: "xl", md: "2xl" }}
        mt={10} 
        mb={5}
        color={useColorModeValue("gray.800", "gray.100")}
        _before={{
          bg: borderColor,
        }}
        initial={{ opacity: 0, x: -10 }}
        animate={{ 
          opacity: 1, 
          x: 0,
          transition: { duration: 0.4, ease: "easeOut" }
        }}
        {...props} 
      />
    );
  },
  
  h3: (props) => {
    return (
      <StyledHeading3 
        as="h3" 
        fontWeight="600" 
        fontSize={{ base: "lg", md: "xl" }}
        mt={8} 
        mb={4}
        color={useColorModeValue("gray.700", "gray.200")}
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.3, ease: "easeOut" }
        }}
        {...props} 
      >
        <Circle
          size="28px"
          bg={useColorModeValue("purple.50", "purple.900")}
          color={useColorModeValue("purple.500", "purple.300")}
          mr={3}
          boxShadow="sm"
          borderWidth="1px"
          borderColor={useColorModeValue("purple.100", "purple.700")}
        >
          <Icon as={FaCircle} boxSize={2} />
        </Circle>
        {props.children}
      </StyledHeading3>
    );
  },
  
  h4: (props) => {
    return (
      <MotionHeading 
        as="h4" 
        fontWeight="600" 
        fontSize={{ base: "md", md: "lg" }}
        mt={6} 
        mb={3}
        color={useColorModeValue("gray.700", "gray.300")}
        borderBottomWidth="1px"
        borderColor={useColorModeValue("gray.200", "gray.700")}
        paddingBottom={2}
        initial={{ opacity: 0, y: 5 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.2, ease: "easeOut" }
        }}
        {...props} 
      />
    );
  },
  
  p: (props) => {
    return (
      <StyledParagraph 
        fontSize={{ base: "md", md: "lg" }}
        fontWeight="400" 
        mt={3} 
        mb={5} 
        lineHeight="1.8"  
        color={useColorModeValue("gray.700", "gray.300")} 
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          transition: { duration: 0.3 }
        }}
        _hover={{
          color: useColorModeValue("gray.800", "gray.200")
        }}
        {...props} 
      />
    );
  },
  
  blockquote: (props) => {
    return (
      <MotionFlex
        borderLeftWidth="4px"
        borderColor={useColorModeValue("blue.400", "blue.300")}
        bg={useColorModeValue("blue.50", "blue.900")}
        color={useColorModeValue("gray.700", "gray.300")}
        p={5}
        my={6}
        borderRadius="md"
        boxShadow="sm"
        position="relative"
        initial={{ opacity: 0, x: -10 }}
        animate={{ 
          opacity: 1, 
          x: 0,
          transition: { duration: 0.4 }
        }}
      >
        <Icon 
          as={FaQuoteLeft} 
          position="absolute"
          top={3}
          left={3}
          color={useColorModeValue("blue.300", "blue.500")}
          opacity={0.3}
          boxSize={6}
        />
        <Box pl={8} {...props} />
      </MotionFlex>
    );
  },
  
  ul: (props) => {
    return (
      <MotionBox
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.3, staggerChildren: 0.1 }
        }}
      >
        {/* <Flex align="center" mb={3}>
          <Icon 
            as={MdFormatListBulleted} 
            color={useColorModeValue("green.500", "green.300")} 
            mr={2}
          />
          <Text 
            fontSize="sm" 
            fontWeight="medium" 
            color={useColorModeValue("gray.600", "gray.400")}
            textTransform="uppercase"
            letterSpacing="wide"
          >
            List Items
          </Text>
        </Flex> */}
        <Box
          // bg={useColorModeValue("gray.50", "gray.800")}
          p={4}
          borderRadius="md"
          // borderWidth="1px"
          // borderColor={useColorModeValue("gray.100", "gray.700")}
        >
          <UnorderedList 
            fontSize={{ base: "md", md: "lg" }}
            fontWeight="400" 
            spacing={3}
            color={useColorModeValue("gray.700", "gray.300")} 
            mb={4} 
            pl={1} 
            {...props} 
          />
        </Box>
      </MotionBox>
    );
  },
  
  ol: (props) => {
    return (
      <MotionBox
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.3, staggerChildren: 0.1 }
        }}
      >
        {/* <Flex align="center" mb={3}>
          <Badge 
            colorScheme="orange" 
            variant="subtle" 
            px={2} 
            py={1}
            borderRadius="full"
          >
            Steps
          </Badge>
        </Flex> */}
        <Box
          bg={useColorModeValue("orange.50", "rgba(237, 137, 54, 0.1)")}
          p={4}
          borderRadius="md"
          borderWidth="1px"
          borderColor={useColorModeValue("orange.100", "orange.800")}
        >
          <OrderedList 
            fontSize={{ base: "md", md: "lg" }}
            fontWeight="400" 
            spacing={3}
            color={useColorModeValue("gray.700", "gray.300")} 
            mb={4} 
            pl={4} 
            {...props} 
          />
        </Box>
      </MotionBox>
    );
  },
  
  li: (props) => {
    return (
      <StyledListItem 
        pb={2}
        _hover={{
          color: useColorModeValue("gray.800", "gray.200")
        }}
        {...props} 
      />
    );
  },
  
  code: (props) => {
    return (
      <StyledCode 
        p={2} 
        borderRadius="md" 
        bg={useColorModeValue("gray.50", "gray.700")}
        color={useColorModeValue("purple.600", "purple.200")}
        fontSize={{ base: "sm", md: "md" }}
        fontFamily="'Fira Code', monospace"
        letterSpacing="-0.025em"
        boxShadow="sm"
        borderWidth="1px"
        borderColor={useColorModeValue("gray.200", "gray.600")}
        position="relative"
        _before={{
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "2px",
          bgGradient: useColorModeValue(
            "linear(to-r, purple.300, blue.300)",
            "linear(to-r, purple.200, blue.200)"
          ),
        }}
        {...props} 
      />
    );
  },
  
  pre: (props) => {
    return (
      <MotionBox
        my={6}
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.4 }
        }}
      >
        {/* <Flex 
          align="center" 
          bg={useColorModeValue("gray.100", "gray.800")} 
          px={4} 
          py={2}
          borderTopRadius="md"
          borderWidth="1px"
          borderBottomWidth="0"
          borderColor={useColorModeValue("gray.200", "gray.600")}
        >
          <Icon as={MdCode} mr={2} color={useColorModeValue("gray.500", "gray.400")} />
          <Text fontSize="xs" fontWeight="medium" color={useColorModeValue("gray.600", "gray.400")}>
            CODE SNIPPET
          </Text>
        </Flex> */}
        <Box
          p={4}
          bg={useColorModeValue("gray.50", "gray.900")}
          borderBottomRadius="md"
          borderWidth="1px"
          borderColor={useColorModeValue("gray.200", "gray.600")}
          overflowX="auto"
          fontFamily="'Fira Code', monospace"
          fontSize="sm"
          {...props}
        />
      </MotionBox>
    );
  },
  
  hr: () => {
    return (
      <Divider 
      my={8}
      borderColor={useColorModeValue("gray.200", "gray.600")}
      opacity={0.6}
      _before={{
        content: '""',
        display: "block",
        width: "40px",
        height: "4px",
        mx: "auto",
        borderRadius: "full",
        bg: useColorModeValue("blue.400", "blue.500"),
        mb: "-2px"
      }}
    />
  );
},

a: (props) => {
  return (
    <Link
      color={useColorModeValue("blue.600", "blue.300")}
      fontWeight="medium"
      textDecoration="none"
      borderBottomWidth="1px"
      borderBottomColor={useColorModeValue("blue.200", "blue.700")}
      _hover={{
        color: useColorModeValue("blue.700", "blue.200"),
        borderBottomColor: useColorModeValue("blue.500", "blue.400"),
        textDecoration: "none"
      }}
      transition="all 0.2s"
      display="inline-flex"
      alignItems="center"
      isExternal
      {...props}
    >
      {props.children}
      <Icon as={FaExternalLinkAlt} boxSize={3} ml={1} />
    </Link>
  );
},

img: (props) => {
  return (
    <MotionBox
      my={6}
      borderRadius="lg"
      overflow="hidden"
      boxShadow="lg"
      borderWidth="1px"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        transition: { duration: 0.5 }
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Box as="img" width="100%" {...props} />
    </MotionBox>
  );
},

strong: (props) => {
  return (
    <Text
      as="strong"
      fontWeight="700"
      color={useColorModeValue("gray.800", "gray.100")}
      {...props}
    />
  );
},

em: (props) => {
  return (
    <Text
      as="em"
      fontStyle="italic"
      color={useColorModeValue("purple.700", "purple.300")}
      {...props}
    />
  );
},

table: (props) => {
  return (
    <MotionBox
      my={8}
      overflowX="auto"
      borderRadius="lg"
      boxShadow="md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.5 }
      }}
    >
      <Box
        as="table"
        width="100%"
        borderWidth="1px"
        borderColor={useColorModeValue("gray.200", "gray.700")}
        {...props}
        style={{ borderCollapse: "collapse" }}
      />
    </MotionBox>
  );
},

th: (props) => {
  return (
    <Box
      as="th"
      // bg={useColorModeValue("gray.50", "gray.800")}
      px={4}
      py={3}
      fontSize="sm"
      fontWeight="600"
      textAlign="left"
      textTransform="uppercase"
      letterSpacing="wider"
      borderBottomWidth="1px"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      color={useColorModeValue("gray.600", "gray.300")}
      {...props}
    />
  );
},

td: (props) => {
  return (
    <Box
      as="td"
      px={4}
      py={3}
      fontSize="sm"
      borderBottomWidth="1px"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      {...props}
    />
  );
}
};

const ProjectContent = ({ project }) => {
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
  "rgba(255, 255, 255, 0.5)", 
  "rgba(26, 32, 44, 0.5)"
);
const glassBorder = useColorModeValue(
  "rgba(255, 255, 255, 0.5)", 
  "rgba(255, 255, 255, 0.1)"
);
const cardBg = useColorModeValue(
  "rgba(255, 255, 255, 0.2)", 
  "rgba(45, 55, 72, 0.2)"
);

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

return (
  <Box w={"100%"}>
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      bg={glassBg}
      backdropFilter="blur(12px)"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={glassBorder}
      overflow="hidden"
      boxShadow="xl"
      position="relative"
      // mb={8}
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
      <Box
        position="relative"
        zIndex="1"
        p={{ base: 6, md: 10 }}
        bg={cardBg}
        backdropFilter="blur(8px)"
      >
        <Box maxW={"2xl"} mx={"auto"}>
          <ReactMarkdown components={MarkdownComponents}>
            {project.content}
          </ReactMarkdown>
        </Box>
      </Box>
    </MotionBox>
  </Box>
);
};

export default ProjectContent;