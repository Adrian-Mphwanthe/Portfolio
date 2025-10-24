import { 
  VStack, 
  Container, 
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';

import AboutHero from './components/AboutHero';
import PersonalJourney from './components/PersonalJourney';
import Skills from './components/Skills';
import Education from './components/Education';
import WorkExperience from './components/WorkExperience';
import ContactMeCTA from '../../components/ContactMeCTA';
import AwardsAndAchievements from './components/AwardsAndAchievements';
import InterestsAndHobbies from './components/InterestdAndHobbies';

const AboutTemplate = () => {
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];
  const pageTitle = "About Me";

  return (
    <PageTransition>
      <SEO 
        title="About"
        description="About description."
        keywords="About Keywords"
        url="/about"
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
            pt={{ base: 4, md: 0}}
          >
            <ScrollAnimation>
              <AboutHero
                breadcrumbItems={breadcrumbItems}
                pageTitle={pageTitle}
              />
            </ScrollAnimation>
            
            <ScrollAnimation>
              <PersonalJourney />
            </ScrollAnimation>
            
            <ScrollAnimation>
              <Skills />
            </ScrollAnimation>
            
            <ScrollAnimation>
              <Education />
            </ScrollAnimation>
            
            <ScrollAnimation>
              <WorkExperience />
            </ScrollAnimation>

            <ScrollAnimation>
              <AwardsAndAchievements />
            </ScrollAnimation>

            <ScrollAnimation>
              <InterestsAndHobbies />
            </ScrollAnimation>

            <ScrollAnimation>
              <ContactMeCTA />
            </ScrollAnimation>
          </VStack>
        </Container>
    </PageTransition>
  );
};

export default AboutTemplate;