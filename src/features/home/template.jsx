import { 
  VStack, 
  Container 
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';

import Hero from './components/Hero';
import Expertise from './components/Expertise';
import ProjectsPreview from './components/ProjectsPreview';
import BlogPreview from './components/BlogPreview';
import Approach from './components/Approach';
import FAQ from './components/FAQ';
// import ContactCTA from './components/ContactCTA';
import ContactMeCTA from '../../components/ContactMeCTA';

const HomeTemplate = () => {
  return (
    <PageTransition>
      <SEO 
        title="Home"
        description="Welcome to my personal website. I offer web development and design services."
        keywords="web development, design, React, JavaScript"
        url="/"
      />
      <Container 
        maxW="container.lg"
        pt={{base: 16, md: 24}}
        pb={4}
        px={{ base: 2, md: 4}}
        mx={"auto"}
      >
        <VStack 
          align="stretch" 
          spacing={4} 
          w={"100%"}
          pt={{ base: 4, md: 2}}
        >
          <ScrollAnimation>
            <Hero />
          </ScrollAnimation>
          
          <ScrollAnimation>
            <Expertise />
          </ScrollAnimation>

          <ScrollAnimation>
            <ProjectsPreview />
          </ScrollAnimation>

          <ScrollAnimation>
            <BlogPreview />
          </ScrollAnimation>

          <ScrollAnimation>
            <Approach />
          </ScrollAnimation>

          <ScrollAnimation>
            <FAQ />
          </ScrollAnimation>

          {/* <ScrollAnimation>
            <ContactCTA />
          </ScrollAnimation> */}
          <ScrollAnimation>
            <ContactMeCTA />
          </ScrollAnimation>
        </VStack>
      </Container>
    </PageTransition>
  );
};

export default HomeTemplate;