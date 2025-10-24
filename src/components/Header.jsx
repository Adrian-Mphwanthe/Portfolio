import { useState, useEffect } from 'react';
import {
  Box,
  Flex,
  useColorModeValue,
  Link,
  Image,
  HStack,
  Button,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  VStack,
  useDisclosure,
  Divider,
  Text,
  Icon,
  IconButton,
  useColorMode,
  Container,
  Tooltip,
  Badge,
  Circle,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Collapse,
  useBreakpointValue
} from '@chakra-ui/react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HiMenuAlt3 } from 'react-icons/hi';
import { HiMiniSun, HiMoon } from 'react-icons/hi2';
import { MdCircle, MdOutlineArrowDropDown, MdOutlineCode, MdOutlineBusinessCenter, MdOutlineArticle } from 'react-icons/md';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGithub, FaRegEnvelope, FaRegUser } from 'react-icons/fa';
import WhiteLogoImg from "../assets/LOGO_WHITE.svg";
import BlackLogoImg from "../assets/LOGO_BLACK.svg";

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionHStack = motion(HStack);
const MotionImage = motion(Image);
const MotionText = motion(Text);

// Social links data
const socialLinksList = [
  { icon: FaFacebook, href: 'https://facebook.com', label: 'Facebook Profile', color: 'facebook' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter Profile', color: 'twitter' },
  { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn Profile', color: 'linkedin' },
  { icon: FaGithub, href: 'https://github.com', label: 'GitHub Profile', color: 'gray' },
];

// Navigation items with dropdown menus
const navItems = [
  { name: 'Home', path: '/' },
  { 
    name: 'About', 
    path: '/about',
    // dropdown: [
    //   { name: 'My Story', path: '/about#story' },
    //   { name: 'Skills & Expertise', path: '/about#skills' },
    //   { name: 'Experience', path: '/about#experience' },
    //   { name: 'Education', path: '/about#education' },
    // ]
  },
  { 
    name: 'Projects', 
    path: '/projects',
    // dropdown: [
    //   { name: 'Software Development', path: '/projects?category=software' },
    //   { name: 'Business Ventures', path: '/projects?category=business' },
    //   { name: 'Open Source', path: '/projects?category=opensource' },
    // ]
  },
  { 
    name: 'Blog', 
    path: '/blog',
    // dropdown: [
    //   { name: 'Tech Articles', path: '/blog?category=tech' },
    //   { name: 'Business Insights', path: '/blog?category=business' },
    //   { name: 'Tutorials', path: '/blog?category=tutorials' },
    // ]
  },
  { name: 'Contact', path: '/contact' },
];

const LogoComponent = ({ ...props }) => {
  return (
    <MotionHStack 
      spacing={2} 
      {...props}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <MotionBox
        borderRadius="md"
        h={"36px"} 
        w={"36px"}
        display="flex"
        alignItems="center"
        justifyContent="center"
        transition="all 0.3s ease"
      >
        <MotionImage 
          src={useColorModeValue(BlackLogoImg, WhiteLogoImg)} 
          h={"28px"} 
          w={"28px"} 
          alt='Adrian Mphwanthe Logo'
          transition="all 0.3s ease"
        />
      </MotionBox>

      <VStack 
        spacing={0} 
        align="start"
        pt={2}
      >
        <MotionText
          fontSize="sm"
          fontWeight="600"
          color={useColorModeValue("gray.800", "gray.100")}
          letterSpacing="wider"
          textTransform="uppercase"
          lineHeight="0.75"
        >
          Adrian
        </MotionText>
        <MotionText
          fontSize="xs"
          fontWeight="400"
          color={useColorModeValue("gray.800", "gray.100")}
          letterSpacing="narrower"
        >
          Mphwanthe
        </MotionText>
      </VStack>
    </MotionHStack>
  );
};

const ColorModeToggle = ({ ...props }) => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Tooltip 
      label={`Switch to ${colorMode === 'light' ? 'dark' : 'light'} mode`} 
      placement="bottom"
      hasArrow
    >
      <IconButton
        aria-label={`Switch to ${colorMode === 'light' ? 'dark' : 'light'} mode`}
        icon={
          <MotionBox
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 180] }}
            transition={{ duration: 0.5, type: "spring" }}
            key={colorMode}
          >
            {colorMode === 'light' 
              ? <Icon as={HiMoon} boxSize={5} /> 
              : <Icon as={HiMiniSun} boxSize={6} />
            }
          </MotionBox>
        }
        onClick={toggleColorMode}
        variant="ghost"
        rounded={"full"}
        color={useColorModeValue('gray.700', 'gray.100')}
        bgColor={"transparent"}
        _hover={{
          bgColor: useColorModeValue('darkAlpha.50', 'lightAlpha.50')
        }}
        {...props}
      />
    </Tooltip>
  );
};

const DesktopNavLink = ({ children, to, dropdown, isActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasDropdown = dropdown && dropdown.length > 0;

  const isActiveAccentGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
  );
  
  const inactiveTextAccentGradient = useColorModeValue(
    "linear(to-r, gray.700, gray.700)",
    "linear(to-r, gray.200, gray.200)"
  );

  return (
    <Box position="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <Link
        as={RouterLink}
        to={to}
        px={3}
        py={1}
        rounded={'full'}
        position="relative"
        fontWeight={isActive ? 'bold' : 'medium'}
        color={isActive ? useColorModeValue('blue.600', 'blue.200') : useColorModeValue('gray.700', 'gray.200')}
        // bg={isActive ? useColorModeValue('blue.50', 'blue.900') : 'transparent'}
        // _hover={{
        //   textDecoration: 'none',
        //   bg: useColorModeValue('gray.100', 'gray.700'),
        // }}
        
        transition="all 0.2s"
        display="flex"
        alignItems="center"
      >
        <Text
          bgClip={"text"}
          bgGradient={ isActive ? isActiveAccentGradient : inactiveTextAccentGradient }
        >
          {children}
        </Text>
        {isActive && (
          <Box
            position="absolute"
            left="0"
            right="0"
            top={0}
            bottom={0}
            bgGradient={isActiveAccentGradient}
            borderRadius={"full"}
            opacity={useColorModeValue(0.1, 0.05)}
          />
        )}
        {hasDropdown && (
          <Icon 
            as={MdOutlineArrowDropDown} 
            ml={1} 
            boxSize={5} 
            transform={isOpen ? 'rotate(180deg)' : 'rotate(0)'}
            transition="transform 0.2s"
          />
        )}
      </Link>
      
      {hasDropdown && (
        <Collapse in={isOpen} animateOpacity>
          <Box
            position="absolute"
            top="100%"
            left="50%"
            transform="translateX(-50%)"
            mt={2}
            zIndex={10}
            minW="180px"
            bg={useColorModeValue('rgba(255, 255, 255, 0.9)', 'rgba(26, 32, 44, 0.9)')}
            backdropFilter="blur(16px)"
            borderRadius="md"
            boxShadow="lg"
            borderWidth="1px"
            borderColor={useColorModeValue('gray.200', 'gray.700')}
            overflow="hidden"
          >
            <VStack align="stretch" spacing={0}>
              {dropdown.map((item, idx) => (
                <Link
                  key={idx}
                  as={RouterLink}
                  to={item.path}
                  px={4}
                  py={2}
                  fontSize="sm"
                  fontWeight="medium"
                  color={useColorModeValue('gray.700', 'gray.200')}
                  _hover={{
                    bg: useColorModeValue('blue.50', 'blue.900'),
                    color: useColorModeValue('blue.600', 'blue.200'),
                  }}
                  transition="all 0.2s"
                >
                  {item.name}
                </Link>
              ))}
            </VStack>
          </Box>
        </Collapse>
      )}
    </Box>
  );
};

const MobileNavLink = ({ children, to, dropdown, onClick, isActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasDropdown = dropdown && dropdown.length > 0;
  const navigate = useNavigate();

  const IndicatorAccentGradient = useColorModeValue(
    "linear(to-t, blue.400, purple.500)",
    "linear(to-t, blue.300, purple.400)"
  );

  const isActiveAccentGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
  );
  const inactiveTextAccentGradient = useColorModeValue(
    "linear(to-r, gray.700, gray.700)",
    "linear(to-r, gray.200, gray.200)"
  );
  
  const handleClick = () => {
    if (hasDropdown) {
      setIsOpen(!isOpen);
    } else {
      onClick();
      navigate(to);
    }
  };
  
  const handleDropdownItemClick = (path) => {
    onClick();
    navigate(path);
  };

  return (
    <VStack align="stretch" spacing={0} width="100%">
      <Flex
        px={8}
        py={3}
        position="relative"
        fontWeight={isActive ? 'bold' : 'medium'}
        // bg={isActive ? useColorModeValue('blue.50', 'blue.900') : 'transparent'}
        // color={isActive ? useColorModeValue('blue.600', 'blue.200') : useColorModeValue('gray.700', 'gray.200')}
        // _hover={{
        //   bg: useColorModeValue('gray.100', 'gray.700'),
        // }}
        transition="all 0.2s"
        cursor="pointer"
        onClick={handleClick}
        justify="space-between"
        align="center"
      >
        <Text 
          bgClip={"text"}
          bgGradient={ isActive ? isActiveAccentGradient : inactiveTextAccentGradient }
        >
          {children}
        </Text>
        {hasDropdown && (
          <Icon 
            as={MdOutlineArrowDropDown} 
            boxSize={5} 
            transform={isOpen ? 'rotate(180deg)' : 'rotate(0)'}
            transition="transform 0.2s"
          />
        )}
        
        {isActive && (
          <Box
            position="absolute"
            left="0"
            right="0"
            top={2}
            bottom={2}
            height={"calc(100% - 1rem)"} 
            width="3px"
            // bg={useColorModeValue('blue.500', 'blue.200')}
            bgGradient={IndicatorAccentGradient}
            borderRadius="full"
          />
        )}
        {isActive && (
          <Box
            position="absolute"
            left="0"
            right="0"
            top={0}
            bottom={0}
            bgGradient={isActiveAccentGradient}
            opacity={useColorModeValue(0.1, 0.05)}
          />
        )}
      </Flex>
      
      {hasDropdown && (
        <Collapse in={isOpen} animateOpacity>
          <VStack align="stretch" spacing={0} bg={useColorModeValue('gray.50', 'gray.800')}>
            {dropdown.map((item, idx) => (
              <Flex
                key={idx}
                px={12}
                py={2}
                fontSize="sm"
                fontWeight="medium"
                color={useColorModeValue('gray.600', 'gray.300')}
                _hover={{
                  bg: useColorModeValue('blue.50', 'blue.900'),
                  color: useColorModeValue('blue.600', 'blue.200'),
                }}
                transition="all 0.2s"
                cursor="pointer"
                onClick={() => handleDropdownItemClick(item.path)}
              >
                {item.name}
              </Flex>
            ))}
          </VStack>
        </Collapse>
      )}
    </VStack>
  );
};

const MobileDrawer = ({ isOpen, onClose }) => {
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const accentGradient = useColorModeValue(
    "linear(to-r, blue.400, purple.500)",
    "linear(to-r, blue.300, purple.400)"
  );

  return (
    <Drawer 
      isOpen={isOpen} 
      placement="bottom" 
      onClose={onClose} 
      size="full" 
      minHeight="100vh" 
      minWidth="100vw"
    >
      <DrawerOverlay backdropFilter="blur(8px)" />
      <DrawerContent 
        bg={useColorModeValue('rgba(255, 255, 255, 0.95)', 'rgba(26, 32, 44, 0.95)')}
        backdropFilter="blur(16px)"
        borderRadius="none"
      >
        <DrawerHeader>
          <HStack 
            spacing={2} 
            align="center" 
            justify="space-between" 
            pr={12}
            pl={1}
          >
            <LogoComponent />
            <ColorModeToggle />
          </HStack>
          <DrawerCloseButton 
            rounded="full" 
            size={"md"} 
            top={4} 
            right={8}
            boxSize={"10"} 
          />
        </DrawerHeader>
        
        <DrawerBody p={0} py={4}>
          <VStack spacing={8} align="stretch" w={"100%"}>
            <VStack spacing={0} align="stretch" w={"100%"}>
              <Text 
                fontSize="xs" 
                fontWeight="600"
                textAlign={"left"}
                textTransform={"uppercase"}
                color={useColorModeValue('gray.600', 'gray.400')}
                mb={2}
                px={8}
              >
                Menu
              </Text>
              {navItems.map((item, index) => (
                <VStack key={index} align={"stretch"} spacing={0}> 
                  <MobileNavLink 
                    to={item.path} 
                    dropdown={item.dropdown}
                    onClick={onClose}
                    isActive={location.pathname === item.path}
                  >
                    {item.name}
                  </MobileNavLink>
                  {index === navItems.length - 1 ? ("") : (
                    <Box py={"2px"} px={8} maxH={"fit-content"}>
                      <Divider borderColor={useColorModeValue("blackAlpha.300", "whiteAlpha.300")} />
                    </Box>
                  )}
                </VStack>
              ))}
            </VStack>
            
            <VStack px={8} spacing={3} align={"center"}>
              <Button
                as={RouterLink}
                to="/contact"
                size="lg"
                // textTransform={"uppercase"}
                colorScheme="blue"
                bgGradient={accentGradient}
                _hover={{
                  bgGradient: accentGradient,
                  transform: 'translateY(-2px)',
                  boxShadow: 'lg'
                }}
                borderRadius="md"
                w={"75%"}
                mx={"auto"}
              >
                Get in Touch
              </Button>

              <HStack spacing={4} justify="left" py={4}>
                {socialLinksList.map((social, index) => (
                  <Link 
                    key={index} 
                    href={social.href} 
                    isExternal
                    aria-label={social.label}
                  >
                    <Circle
                      size="40px"
                      bg={useColorModeValue(`${social.color}.50`, `${social.color}.900`)}
                      color={useColorModeValue(`${social.color}.600`, `${social.color}.200`)}
                      _hover={{
                        transform: 'translateY(-2px)',
                        boxShadow: 'md',
                        bg: useColorModeValue(`${social.color}.100`, `${social.color}.800`)
                      }}
                      transition="all 0.2s"
                    >
                      <Icon as={social.icon} boxSize={5} />
                    </Circle>
                  </Link>
                ))}
              </HStack>

              <HStack
                rounded="full"
                fontSize="sm"
                w="max-content"
              >
                <Link href="mailto:adrian.mphwanthe@gmail.com" isExternal>
                  <Text 
                    fontSize="sm" 
                    textAlign={"right"}
                    color={useColorModeValue('gray.600', 'gray.400')}
                  >
                    Mail Me
                  </Text>
                </Link>
                <Icon as={MdCircle} boxSize={2} color="gray.500" />
                <Link href="tel:+26599424588" isExternal>
                  <Text  
                    fontSize="sm" 
                    textAlign={"right"}
                    color={useColorModeValue('gray.600', 'gray.400')}
                  >
                    Call Me
                  </Text>
                </Link>
              </HStack>

              <Text 
                fontSize="xs" 
                color={useColorModeValue("gray.500", "gray.400")}
                pt={6}
              >
                © {currentYear} All rights reserved.
              </Text>
            </VStack>
          </VStack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

const Header = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const location = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  
  // Responsive values
  const isMobile = useBreakpointValue({ base: true, md: false });
  const logoSize = useBreakpointValue({ base: "36px", md: "40px" });
  
  // Transform values for scroll effects
  const headerBgOpacity = useTransform(
    scrollY, 
    [0, 50], 
    [0.7, 0.9]
  );
  
  const headerHeight = useTransform(
    scrollY,
    [0, 100],
    ["80px", "70px"]
  );
  
  const headerPadding = useTransform(
    scrollY,
    [0, 100],
    ["16px", "12px"]
  );
  
  const logoScale = useTransform(
    scrollY,
    [0, 100],
    [1, 0.9]
  );
  
  // Check if scrolled for conditional styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Glassmorphic styles
  const glassBg = useColorModeValue(
    "rgba(255, 255, 255, 0.8)", 
    "rgba(26, 32, 44, 0.8)"
  );
  
  const glassBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  
  const shadowColor = useColorModeValue(
    "rgba(0, 0, 0, 0.1)",
    "rgba(0, 0, 0, 0.3)"
  );

  const accentGradient = useColorModeValue(
      "linear(to-r, blue.400, purple.500)",
      "linear(to-r, blue.300, purple.400)"
    );

  return (
    <>
      <MotionBox
        as="header"
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={100}
        style={{ 
          height: headerHeight,
          paddingTop: headerPadding,
          paddingBottom: headerPadding,
        }}
        bg={scrolled ? glassBg : "transparent"}
        backdropFilter={scrolled ? "blur(10px)" : "blur(0px)" }
        borderBottom={scrolled ? "1px solid" : "none"}
        borderColor={glassBorder}
        boxShadow={scrolled ? `0 4px 20px ${shadowColor}` : "none"}
        transition="all 0.3s"
      >
        <Container maxW="container.lg">
          <Flex align="center" justify="space-between">
            {/* Logo */}
            <MotionBox style={{ scale: logoScale }}>
              <Link as={RouterLink} to="/" _hover={{ textDecoration: 'none' }}>
                <LogoComponent size={logoSize} />
              </Link>
            </MotionBox>
            
            {/* Desktop Navigation */}
            <HStack spacing={1} display={{ base: 'none', md: 'flex' }}>
              {navItems.map((item, index) => (
                <DesktopNavLink 
                  key={index} 
                  to={item.path} 
                  dropdown={item.dropdown}
                  isActive={location.pathname === item.path}
                >
                  {item.name}
                </DesktopNavLink>
              ))}
            </HStack>
            
            {/* Right Side Actions */}
            <HStack spacing={2}>
              <ColorModeToggle display={{ base: 'none', md: 'flex' }} />
              
              {/* Contact Button (Desktop) */}
              <Button
                as={RouterLink}
                to="/contact"
                size="sm"
                colorScheme="blue"
                bgGradient={accentGradient}
                _hover={{
                  bgGradient: accentGradient,
                  transform: 'translateY(-2px)',
                  boxShadow: 'md'
                }}
                borderRadius="full"
                display={{ base: 'none', md: 'flex' }}
              >
                Get in Touch
              </Button>
              
              {/* Mobile Menu Button */}
              <IconButton
                display={{ base: 'flex', md: 'none' }}
                onClick={onOpen}
                variant="ghost"
                aria-label="Open menu"
                icon={<HiMenuAlt3 size={24} />}
                color={useColorModeValue('gray.800', 'white')}
                _hover={{
                  bg: useColorModeValue('gray.100', 'gray.700')
                }}
              />
            </HStack>
          </Flex>
        </Container>
      </MotionBox>
      
      {/* Mobile Navigation Drawer */}
      <MobileDrawer isOpen={isOpen} onClose={onClose} />
      
      {/* Spacer to prevent content from hiding behind fixed header */}
      {/* <Box height={{ base: "70px", md: "80px" }} /> */}
    </>
  );
};

export default Header;