import { useState, useEffect } from 'react';
import {
  Box, 
  Flex, 
  VStack, 
  Text, 
  HStack, 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink,
  useColorModeValue,
  Icon,
  Badge,
  Tooltip,
  Container,
  Divider
} from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaHome, FaCode, FaBriefcase, FaNewspaper, FaEnvelope } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionBadge = motion(Badge);
const MotionHStack = motion(HStack);

// Icon mapping for different page types
const pageIcons = {
  home: FaHome,
  about: FaBriefcase,
  projects: FaCode,
  blog: FaNewspaper,
  contact: FaEnvelope,
  default: FaCode
};

const BreadcrumbNav = ({ items, pageName }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const controls = useAnimation();
  const location = useLocation();
  const [currentPageIcon, setCurrentPageIcon] = useState(pageIcons.default);
  
  // Determine the current page icon based on the path
  useEffect(() => {
    const path = location.pathname.split('/')[1] || 'home';
    setCurrentPageIcon(pageIcons[path] || pageIcons.default);
  }, [location]);
  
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 }
    }
  };
  
  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      width="100%"
      mb={4}
    >
      <Box width="100%" >
        <MotionFlex
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="xl"
          borderWidth="1px"
          borderColor={glassBorder}
          boxShadow="sm"
          p={{ base: 4, md: 5 }}
          position="relative"
          overflow="hidden"
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "start", md: "center" }}
          variants={itemVariants}
        >
          {/* Decorative elements */}
          <Box
            position="absolute"
            top="-20px"
            right="-20px"
            width="100px"
            height="100px"
            borderRadius="full"
            bg="blue.400"
            opacity="0.1"
            filter="blur(30px)"
            zIndex="0"
          />
          
          <Box
            position="absolute"
            bottom="-30px"
            left="-10px"
            width="80px"
            height="80px"
            borderRadius="full"
            bg="purple.500"
            opacity="0.1"
            filter="blur(25px)"
            zIndex="0"
          />

          <Icon 
            as= {pageIcons.currentPageIcon || pageIcons.default}  // {pageIcon || FaHome} 
            color={useColorModeValue("blue.500", "blue.300")} 
            boxSize={16}
            zIndex="0"
            position="absolute"
            top="16px"
            right="16px"
            // filter="blur(1px)"
            opacity="0.1"
          />
          
          {/* Breadcrumb navigation */}
          <VStack 
            align="start" 
            spacing={1}
            position="relative"
            zIndex="1"
            width={{ base: "100%", md: "auto" }}
          >
            <MotionHStack 
              spacing={2}
              variants={itemVariants}
            >
              <Breadcrumb 
                fontSize="sm" 
                spacing="8px" 
                separator={
                  <Icon 
                    as={ChevronRightIcon} 
                    color={useColorModeValue("blue.500", "blue.300")} 
                    boxSize={4}
                  />
                }
                color={useColorModeValue("gray.600", "gray.400")} 
              >
                {items.map((item, index) => (
                  <BreadcrumbItem key={index}>
                    {index === items.length - 1 ? (
                      <BreadcrumbLink 
                        isCurrentPage
                        fontWeight="medium"
                        color={useColorModeValue("blue.600", "blue.300")}
                        _hover={{ textDecoration: "none" }}
                        display="flex"
                        alignItems="center"
                      >
                        {index === 0 && (
                          <Icon 
                            as={pageIcons[item.name.toLowerCase()] || pageIcons.default} 
                            mr={1} 
                            boxSize={3.5}
                          />
                        )}
                        {item.name}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbLink 
                        as={RouterLink} 
                        to={item.path}
                        display="flex"
                        alignItems="center"
                        _hover={{ 
                          color: useColorModeValue("blue.500", "blue.300"),
                          textDecoration: "none"
                        }}
                        transition="all 0.2s"
                      >
                        {index === 0 && (
                          <Icon 
                            as={pageIcons[item.name.toLowerCase()] || pageIcons.default} 
                            mr={1} 
                            boxSize={3.5}
                          />
                        )}
                        {item.name}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                ))}
              </Breadcrumb>
            </MotionHStack>
            
            <MotionText 
              fontSize={{ base: "xl", md: "2xl" }} 
              fontWeight="600"
              bgGradient={accentGradient}
              bgClip="text"
              variants={itemVariants}
              display="flex"
              alignItems="center"
              gap={2}
            >
              {/* <Icon 
                as={currentPageIcon} 
                boxSize={6} 
                color={useColorModeValue("blue.500", "blue.300")}
              /> */}
              {pageName}
            </MotionText>
          </VStack>
          
          {/* Page location indicator */}
          {/* <MotionHStack
            bg={useColorModeValue("rgba(255, 255, 255, 0.8)", "rgba(26, 32, 44, 0.8)")}
            borderRadius="full"
            py={2}
            px={4}
            spacing={2}
            boxShadow="sm"
            mt={{ base: 4, md: 0 }}
            variants={itemVariants}
            display={{ base: "none", md: "flex" }}
          >
            <Icon 
              as={MdLocationOn} 
              color={useColorModeValue("blue.500", "blue.300")} 
              boxSize={4}
            />
            <Divider 
              orientation="vertical" 
              height="20px" 
              borderColor={useColorModeValue("gray.300", "gray.600")} 
            />
            <Tooltip label="Current section" placement="top">
              <MotionBadge
                colorScheme="blue"
                variant="subtle"
                borderRadius="full"
                px={3}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {items[items.length - 1]?.name || "Page"}
              </MotionBadge>
            </Tooltip>
          </MotionHStack> */}
        </MotionFlex>
        
        {/* Mobile page location indicator (only visible on small screens) */}
        {/* <MotionHStack
          bg={glassBg}
          backdropFilter="blur(10px)"
          borderRadius="full"
          py={2}
          px={4}
          spacing={2}
          boxShadow="sm"
          mt={3}
          justify="center"
          variants={itemVariants}
          display={{ base: "flex", md: "none" }}
          borderWidth="1px"
          borderColor={glassBorder}
        >
          <Icon 
            as={MdLocationOn} 
            color={useColorModeValue("blue.500", "blue.300")} 
            boxSize={4}
          />
          <Divider 
            orientation="vertical" 
            height="20px" 
            borderColor={useColorModeValue("gray.300", "gray.600")} 
          />
          <MotionBadge
            colorScheme="blue"
            variant="subtle"
            borderRadius="full"
            px={3}
          >
            {items[items.length - 1]?.name || "Page"}
          </MotionBadge>
        </MotionHStack> */}
      </Box>
    </MotionBox>
  );
};

export default BreadcrumbNav;