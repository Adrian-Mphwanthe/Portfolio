import { useState, useEffect } from 'react';
import { 
  Box, 
  Flex, 
  Text, 
  HStack, 
  Link,
  IconButton, 
  useColorModeValue, 
  VStack,
  Container,
  Divider,
  Grid,
  GridItem,
  Icon,
  Button,
  Tooltip,
  Image,
  SimpleGrid,
  Circle,
  Heading,
  useBreakpointValue,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  List,
  ListItem,
  ListIcon,
  Badge,
  chakra
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as RouterLink } from 'react-router-dom';
import { 
  FaGithub, 
  FaTwitter, 
  FaLinkedin, 
  FaDev, 
  FaRegEnvelope, 
  FaMapMarkerAlt, 
  FaPhoneAlt,
  FaArrowRight,
  FaRegCopyright,
  FaCheck,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { 
  MdOutlineCode, 
  MdOutlineBusinessCenter, 
  MdOutlineArticle,
  MdOutlineWeb,
  MdOutlineEmail,
  MdDevices,
  MdArchitecture,
  MdSecurity,
  MdAnalytics,
  MdAutoGraph,
  MdPeople,
  MdLightbulb
} from 'react-icons/md';

import WhiteLogoImg from "../assets/LOGO_WHITE.svg";
import BlackLogoImg from "../assets/LOGO_BLACK.svg";

// Motion components
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionText = motion(Text);
const MotionHeading = motion(Heading);
const MotionDivider = motion(Divider);
const MotionImage = motion(Image);
const MotionBadge = motion(Badge);

// Enhanced service data with detailed information
const servicesData = [
  { 
    id: 'web-dev',
    name: 'Web Development', 
    icon: MdOutlineWeb,
    description: 'Creating responsive, performant web applications with modern frameworks and best practices.',
    detailedDescription: 'I build web applications that combine aesthetic design with technical excellence. My approach focuses on creating responsive, accessible, and performant websites that provide exceptional user experiences across all devices.',
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'GraphQL', 'REST APIs'],
    benefits: [
      'Responsive designs that work on all devices',
      'Performance-optimized code for fast loading',
      'SEO-friendly architecture',
      'Accessible interfaces that comply with WCAG standards'
    ],
    caseStudy: 'Recently developed an e-commerce platform that increased client conversion rates by 35% through improved UX and performance optimizations.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    color: 'blue'
  },
  // { 
  //   id: 'software-arch',
  //   name: 'Software Architecture', 
  //   icon: MdArchitecture,
  //   description: 'Designing scalable, maintainable software systems that solve complex business problems.',
  //   detailedDescription: 'I design robust software architectures that balance technical requirements with business needs. My solutions emphasize scalability, maintainability, and performance while providing a solid foundation for future growth.',
  //   technologies: ['Microservices', 'Domain-Driven Design', 'Event Sourcing', 'CQRS', 'Cloud-Native'],
  //   benefits: [
  //     'Scalable systems that grow with your business',
  //     'Maintainable codebases that reduce technical debt',
  //     'Resilient architectures with high availability',
  //     'Cost-effective solutions optimized for cloud environments'
  //   ],
  //   caseStudy: 'Redesigned a monolithic application into a microservices architecture, reducing deployment time by 70% and enabling independent scaling of components.',
  //   image: 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  //   color: 'purple'
  // },
  { 
    id: 'business-consulting',
    name: 'Business Consulting', 
    icon: MdOutlineBusinessCenter,
    description: 'Providing strategic guidance to optimize operations and drive sustainable growth.',
    detailedDescription: 'I help businesses identify opportunities, overcome challenges, and achieve sustainable growth. My consulting approach combines technical expertise with business acumen to deliver practical, results-oriented strategies.',
    technologies: ['Market Analysis', 'Business Modeling', 'Digital Transformation', 'Process Optimization'],
    benefits: [
      'Data-driven strategies based on market insights',
      'Optimized business processes that increase efficiency',
      'Technology roadmaps aligned with business goals',
      'Competitive positioning that leverages your strengths'
    ],
    caseStudy: 'Helped a startup refine their business model and go-to-market strategy, resulting in successful seed funding and 200% revenue growth in the first year.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    color: 'green'
  },
  { 
    id: 'network-security',
    name: 'Network Security', 
    icon: MdSecurity,
    description: 'Implementing robust security measures to protect digital assets and ensure business continuity.',
    detailedDescription: 'I design and implement comprehensive security solutions that protect your digital assets from evolving threats. My approach focuses on defense-in-depth strategies that balance security with usability and business requirements.',
    technologies: ['Penetration Testing', 'Vulnerability Assessment', 'Zero Trust Architecture', 'Security Auditing'],
    benefits: [
      'Proactive threat detection and prevention',
      'Regulatory compliance with industry standards',
      'Reduced risk of data breaches and downtime',
      'Security awareness and best practices integration'
    ],
    caseStudy: 'Implemented a zero-trust security model for a financial services company, reducing security incidents by 80% while maintaining system performance.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    color: 'red'
  },
  // { 
  //   id: 'data-analytics',
  //   name: 'Data Analytics', 
  //   icon: MdAnalytics,
  //   description: 'Transforming raw data into actionable insights that drive informed business decisions.',
  //   detailedDescription: 'I help businesses leverage their data to gain competitive advantages and make informed decisions. My analytics solutions transform raw data into meaningful insights that reveal opportunities and guide strategic direction.',
  //   technologies: ['Data Visualization', 'Predictive Analytics', 'Business Intelligence', 'ETL Processes'],
  //   benefits: [
  //     'Data-driven decision making across your organization',
  //     'Actionable insights from complex datasets',
  //     'Automated reporting and monitoring systems',
  //     'Predictive models that anticipate market trends'
  //   ],
  //   caseStudy: 'Developed a customer analytics dashboard that identified underserved market segments, leading to a new product line that generated $1.2M in first-year revenue.',
  //   image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  //   color: 'cyan'
  // },
  // { 
  //   id: 'product-strategy',
  //   name: 'Product Strategy', 
  //   icon: MdAutoGraph,
  //   description: 'Developing innovative product strategies that create value and drive market adoption.',
  //   detailedDescription: 'I help businesses conceptualize, develop, and launch successful products that resonate with users and achieve business objectives. My product strategies balance innovation with practicality to create sustainable competitive advantages.',
  //   technologies: ['Market Research', 'User Experience Design', 'MVP Development', 'Product Roadmapping'],
  //   benefits: [
  //     'User-centered products that solve real problems',
  //     'Clear product roadmaps aligned with business goals',
  //     'Efficient development processes that reduce time-to-market',
  //     'Iterative improvement based on user feedback and metrics'
  //   ],
  //   caseStudy: 'Guided a SaaS startup through product development and launch, achieving product-market fit within 6 months and 10,000+ active users in the first year.',
  //   image: 'https://images.unsplash.com/photo-1572177812156-58036aae439c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  //   color: 'orange'
  // },
  // { 
  //   id: 'team-leadership',
  //   name: 'Team Leadership', 
  //   icon: MdPeople,
  //   description: 'Building and leading high-performing technical teams that consistently deliver exceptional results.',
  //   detailedDescription: 'I excel at building, mentoring, and leading technical teams that consistently deliver exceptional results. My leadership approach emphasizes clear communication, continuous learning, and creating an environment where innovation thrives.',
  //   technologies: ['Agile Methodologies', 'Technical Mentoring', 'Performance Management', 'Team Building'],
  //   benefits: [
  //     'High-performing teams aligned with organizational goals',
  //     'Improved team retention through engagement and growth',
  //     'Efficient delivery processes that meet deadlines',
  //     'Balanced technical excellence with business priorities'
  //   ],
  //   caseStudy: 'Transformed an underperforming development team into a high-performing unit, reducing delivery times by 40% and eliminating project backlog within 6 months.',
  //   image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  //   color: 'teal'
  // },
  { 
    id: 'innovation',
    name: 'Innovation & Ideation', 
    icon: MdLightbulb,
    description: 'Fostering innovation through creative problem-solving and design thinking methodologies.',
    detailedDescription: 'I help organizations cultivate innovation through structured yet creative approaches to problem-solving. My innovation frameworks combine design thinking with technical expertise to transform ideas into tangible solutions.',
    technologies: ['Design Thinking', 'Rapid Prototyping', 'Innovation Workshops', 'Concept Validation'],
    benefits: [
      'Breakthrough solutions to complex challenges',
      'Validated concepts that reduce development risk',
      'Innovation culture that engages team members',
      'Competitive differentiation through unique approaches'
    ],
    caseStudy: 'Facilitated innovation workshops that generated three patent-pending technologies and a new product line projected to increase company revenue by 25%.',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    color: 'yellow'
  }
];

// Service details modal component
const ServiceDetailsModal = ({ isOpen, onClose, service }) => {
  if (!service) return null;
  
  const modalBg = useColorModeValue(
    "rgba(255, 255, 255, 0.95)", 
    "rgba(26, 32, 44, 0.95)"
  );
  
  const modalBorder = useColorModeValue(
    "rgba(255, 255, 255, 0.5)", 
    "rgba(255, 255, 255, 0.1)"
  );
  
  const colorScheme = service.color;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" motionPreset="slideInBottom">
      <ModalOverlay backdropFilter="blur(10px)" bg="rgba(0, 0, 0, 0.3)" />
      <ModalContent
        bg={modalBg}
        backdropFilter="blur(10px)"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={modalBorder}
        boxShadow="xl"
        overflow="hidden"
        mx={4}
      >
        {/* Header with image background */}
        <ModalHeader p={0} position="relative" h="180px" overflow="hidden">
          <Box
            position="absolute"
            top={0}
            left={0}
            right={0}
            bottom={0}
            bgImage={`url(${service.image})`}
            bgSize="cover"
            bgPosition="center"
            _after={{
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bg: `${colorScheme}.900`,
              opacity: 0.7
            }}
          />
          
          <Flex 
            position="absolute"
            bottom={0}
            left={0}
            right={0}
            p={6}
            align="center"
            zIndex={1}
          >
            <Flex 
              bg={useColorModeValue("white", "gray.800")}
              w="60px"
              h="60px"
              borderRadius="lg"
              align="center"
              justify="center"
              boxShadow="md"
              mr={4}
            >
              <Icon 
                as={service.icon} 
                boxSize={8} 
                color={`${colorScheme}.500`}
              />
            </Flex>
            
            <VStack align="start" spacing={1}>
              <Heading size="lg" fontWeight="bold" color="white">
                {service.name}
              </Heading>
              <HStack>
                {service.technologies.slice(0, 3).map((tech, idx) => (
                  <Badge
                    key={idx}
                    colorScheme={colorScheme}
                    variant="solid"
                    fontSize="xs"
                    borderRadius="full"
                  >
                    {tech}
                  </Badge>
                ))}
                {service.technologies.length > 3 && (
                  <Badge
                    colorScheme="gray"
                    variant="solid"
                    fontSize="xs"
                    borderRadius="full"
                    >
                      +{service.technologies.length - 3} more
                    </Badge>
                  )}
                </HStack>
              </VStack>
            </Flex>
          </ModalHeader>
          
          <ModalCloseButton 
            size="lg" 
            color="white"
            bg="rgba(0, 0, 0, 0.3)"
            borderRadius="full"
            boxShadow="md"
            _hover={{
              bg: "rgba(0, 0, 0, 0.5)",
              transform: "scale(1.05)"
            }}
            top={4}
            right={4}
            zIndex={2}
          />
          
          <ModalBody p={6}>
            <VStack spacing={6} align="stretch">
              {/* Detailed description */}
              <Box>
                <Text color={useColorModeValue("gray.700", "gray.300")} fontSize="md" lineHeight="tall">
                  {service.detailedDescription}
                </Text>
              </Box>
              
              {/* Key benefits */}
              <Box>
                <Heading size="sm" mb={3} color={useColorModeValue("gray.700", "gray.300")}>
                  Key Benefits
                </Heading>
                <List spacing={2}>
                  {service.benefits.map((benefit, idx) => (
                    <ListItem key={idx} display="flex">
                      <ListIcon 
                        as={FaCheck} 
                        color={`${colorScheme}.500`} 
                        boxSize={4} 
                        mt="2px"
                      />
                      <Text color={useColorModeValue("gray.600", "gray.400")}>
                        {benefit}
                      </Text>
                    </ListItem>
                  ))}
                </List>
              </Box>
              
              {/* Case study */}
              <Box
                bg={useColorModeValue(`${colorScheme}.50`, `${colorScheme}.900`)}
                p={4}
                borderRadius="md"
                borderLeftWidth="4px"
                borderLeftColor={`${colorScheme}.500`}
              >
                <Heading size="sm" mb={2} color={useColorModeValue(`${colorScheme}.700`, `${colorScheme}.200`)}>
                  Case Study
                </Heading>
                <Text color={useColorModeValue("gray.600", "gray.300")} fontSize="sm">
                  {service.caseStudy}
                </Text>
              </Box>
              
              {/* Technologies */}
              <Box>
                <Heading size="sm" mb={3} color={useColorModeValue("gray.700", "gray.300")}>
                  Technologies & Methodologies
                </Heading>
                <Flex flexWrap="wrap" gap={2}>
                  {service.technologies.map((tech, idx) => (
                    <Badge
                      key={idx}
                      colorScheme={colorScheme}
                      variant="subtle"
                      fontSize="sm"
                      py={1}
                      px={2}
                      borderRadius="md"
                    >
                      {tech}
                    </Badge>
                  ))}
                </Flex>
              </Box>
            </VStack>
          </ModalBody>
          
          <ModalFooter
            borderTopWidth="1px"
            borderColor={modalBorder}
            bg={useColorModeValue("gray.50", "gray.800")}
          >
            <Button
              as={RouterLink}
              to="/contact"
              colorScheme={colorScheme}
              rightIcon={<FaArrowRight />}
              mr={3}
              _hover={{
                transform: 'translateY(-2px)',
                boxShadow: 'md'
              }}
              transition="all 0.2s"
            >
              Discuss Your Project
            </Button>
            <Button 
              variant="ghost" 
              onClick={onClose}
              _hover={{
                bg: useColorModeValue("gray.200", "gray.700")
              }}
            >
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  };
  
  // Service card component
  const ServiceCard = ({ service, onClick }) => {
    const bgColor = useColorModeValue('rgba(255, 255, 255, 0.1)', 'rgba(26, 32, 44, 0.2)');
    const hoverBgColor = useColorModeValue('rgba(255, 255, 255, 0.2)', 'rgba(26, 32, 44, 0.3)');
    const borderColor = useColorModeValue('rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)');
    const iconBg = useColorModeValue('rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)');
    
    return (
      <MotionBox
        bg={bgColor}
        backdropFilter="blur(5px)"
        borderWidth="1px"
        borderColor={borderColor}
        borderRadius="lg"
        p={3}
        cursor="pointer"
        transition="all 0.3s"
        _hover={{
          bg: hoverBgColor,
          transform: 'translateY(-2px)',
          boxShadow: 'md'
        }}
        onClick={() => onClick(service)}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.98 }}
        role="group"
      >
        <HStack spacing={3} align="center">
          <Circle 
            size="40px" 
            bg={iconBg}
            color={`${service.color}.500`}
          >
            <Icon as={service.icon} boxSize={5} />
          </Circle>
          <Text 
            color={useColorModeValue("gray.900", "gray.50")} // "white" 
            fontWeight="medium" 
            fontSize="sm"
            _groupHover={{ color: `${service.color}.500` }}
            transition="all 0.2s"
          >
            {service.name}
          </Text>
        </HStack>
      </MotionBox>
    );
  };
  
  // Social media links
  const socialLinks = [
    { label: 'GitHub', icon: FaGithub, href: 'https://github.com' },
    { label: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com' },
    { label: 'Twitter', icon: FaTwitter, href: 'https://twitter.com' },
    { label: 'Dev.to', icon: FaDev, href: 'https://dev.to' }
  ];
  
  // Quick links
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];
  
  const Footer = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [selectedService, setSelectedService] = useState(null);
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
    
    // Handle service card click
    const handleServiceClick = (service) => {
      setSelectedService(service);
      onOpen();
    };
    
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
    
    // Responsive adjustments
    const logoSize = useBreakpointValue({ base: "64px", md: "96px" });
    const serviceColumns = useBreakpointValue({ base: 1, sm: 2, md: 4 });
    
    return (
      <Box
        as="footer"
        // bg="gray.900"
        // color="white"
        position="relative"
        overflow="hidden"
        ref={ref}
      >
        {/* Background decorative elements */}
        {/* <Box
          position="absolute"
          top="-100px"
          right="-100px"
          width="300px"
          height="300px"
          borderRadius="full"
          bg="blue.900"
          opacity="0.2"
          filter="blur(70px)"
        /> */}
        
        {/* <Box
          position="absolute"
          bottom="-100px"
          left="-100px"
          width="300px"
          height="300px"
          borderRadius="full"
          bg="purple.900"
          opacity="0.2"
          filter="blur(70px)"
        /> */}
        
        <Container maxW="container.lg" py={12} position="relative" zIndex={1}>
          <MotionBox
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            {/* Top section with logo and contact info */}
            <Flex 
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "center", md: "flex-start" }}
              mb={10}
            >
              <MotionBox variants={itemVariants} mb={{ base: 6, md: 0 }} w={{ base: "100%", md: "25%" }}>
                <VStack align={{ base: "center", md: "flex-start" }} spacing={4}>
                  <MotionImage 
                    src={useColorModeValue(BlackLogoImg, WhiteLogoImg)} 
                    alt="Adrian Mphwanthe Logo" 
                    width={logoSize}
                    variants={itemVariants}
                    filter={"grayscale(50%)"}
                  />

                  <MotionText 
                    fontSize="sm" 
                    color={useColorModeValue("gray.600","gray.400")}
                    maxW="sm"
                    textAlign={{ base: "center", md: "left" }}
                    variants={itemVariants}
                  >
                    Passionate software developer & entrepreneur with a knack for
                    creating innovative solutions that make a difference.
                  </MotionText>
                  
                  <HStack spacing={4} mt={2}>
                    {socialLinks.map((social, index) => (
                      <MotionBox 
                        key={index}
                        variants={itemVariants}
                        custom={index}
                      >
                        <Tooltip label={social.label}>
                          <IconButton
                            as="a"
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            icon={<social.icon />}
                            size="md"
                            variant="ghost"
                            color="gray.500"
                            _hover={{
                              bg: "whiteAlpha.200",
                              color: "white",
                              transform: "translateY(-2px)"
                            }}
                            transition="all 0.2s"
                          />
                        </Tooltip>
                      </MotionBox>
                    ))}
                  </HStack>
                </VStack>
              </MotionBox>
              
              <MotionBox variants={itemVariants} mb={{ base: 6, md: 0 }}>
                <VStack align={{ base: "center", md: "flex-start" }} spacing={4}>
                  <Heading size="sm" color={useColorModeValue("gray.600","gray.200")} mb={2}>
                    Services I Offer
                  </Heading>
                  <VStack align={"stretch"}>
                    {servicesData.map((service, index) => (
                      <MotionBox
                        key={service.id}
                        variants={itemVariants}
                        custom={index}
                      >
                        <ServiceCard 
                          service={service} 
                          onClick={handleServiceClick}
                        />
                      </MotionBox>
                    ))}

                  </VStack>
                </VStack>
              </MotionBox>

              <MotionBox variants={itemVariants} mb={{ base: 6, md: 0 }}>
                <VStack align={{ base: "center", md: "flex-start" }} spacing={4}>
                  <Heading size="sm" color={useColorModeValue("gray.600","gray.200")} mb={2}>
                    Contact Information
                  </Heading>
                  
                  <HStack spacing={3}>
                    <Icon as={FaMapMarkerAlt} color={useColorModeValue("gray.500","gray.400")} />
                    <Text color={useColorModeValue("gray.500","gray.400")} fontSize="sm">
                      Lilongwe, Malawi
                    </Text>
                  </HStack>
                  
                  <HStack spacing={3}>
                    <Icon as={FaRegEnvelope} color={useColorModeValue("gray.500","gray.400")} />
                    <Link 
                      href="mailto:adrian.mphwanthe@gmail.com" 
                      color={useColorModeValue("gray.500","gray.400")}
                      fontSize="sm"
                      _hover={{ color: useColorModeValue("gray.600","gray.300"), textDecoration: "none" }}
                    >
                      adrian.mphwanthe@gmail.com
                    </Link>
                  </HStack>
                  
                  <HStack spacing={3}>
                    <Icon as={FaPhoneAlt} color={useColorModeValue("gray.500","gray.400")} />
                    <Link 
                      href="tel:+265999424588" 
                      color={useColorModeValue("gray.500","gray.400")}
                      fontSize="sm"
                      _hover={{ color: useColorModeValue("gray.600","gray.300"), textDecoration: "none" }}
                    >
                      +265 999 424 588
                    </Link>
                  </HStack>
                </VStack>
              </MotionBox>
              
              <MotionBox variants={itemVariants} mb={{ base: 6, md: 0 }}>
                <VStack align={{ base: "center", md: "flex-start" }} spacing={4}>
                  <Heading size="sm" color={useColorModeValue("gray.600","gray.200")} mb={2}>
                    Quick Links
                  </Heading>
                  
                  {quickLinks.map((link, index) => (
                    <Link 
                      key={index}
                      as={RouterLink}
                      to={link.path}
                      color={useColorModeValue("gray.500","gray.400")}
                      fontSize="sm"
                      _hover={{ color: useColorModeValue("gray.600","gray.300"), textDecoration: "none" }}
                      display="flex"
                      alignItems="center"
                    >
                      <Icon as={FaArrowRight} boxSize={3} mr={2} />
                      {link.name}
                    </Link>
                  ))}
                </VStack>
              </MotionBox>
            </Flex>
            
            {/* Middle divider */}
            <MotionDivider 
              borderColor={useColorModeValue("blackAlpha.200" ,"whiteAlpha.300" )} 
              mb={8}
              variants={itemVariants}
            />
            
            {/* Services section */}
            {/* <MotionBox variants={itemVariants} mb={10}>
              <Heading 
                size="md" 
                color={useColorModeValue("gray.700","gray.200")} 
                mb={6}
                textAlign="center"
              >
                Services I Offer
              </Heading>
              
              <SimpleGrid columns={serviceColumns} spacing={4}>
                {servicesData.map((service, index) => (
                  <MotionBox
                    key={service.id}
                    variants={itemVariants}
                    custom={index}
                  >
                    <ServiceCard 
                      service={service} 
                      onClick={handleServiceClick}
                    />
                  </MotionBox>
                ))}
              </SimpleGrid>
            </MotionBox> */}
            
            {/* Bottom copyright section */}
            <MotionBox 
              variants={itemVariants}
              textAlign="center"
            >
              <Text color="gray.500" fontSize="sm">
                <Icon as={FaRegCopyright} boxSize={3} mr={1} />
                {new Date().getFullYear()} Adrian Mphwanthe. All rights reserved.
              </Text>
            </MotionBox>
          </MotionBox>
        </Container>
        
      {/* Service details modal */}
      <ServiceDetailsModal 
        isOpen={isOpen} 
        onClose={onClose} 
        service={selectedService}
      />
    </Box>
  );
};

export default Footer;