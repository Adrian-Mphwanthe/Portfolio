import { 
  VStack, 
  Container, 
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';

import ContactHero from './components/ContactHero';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import NewsletterSignup from '../../components/NewsletterSignup';

const ContactTemplate = () => {
  const pageTitle = "Contact Me";
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <PageTransition>
      <SEO 
        title="Contact"
        description="Contact description."
        keywords="Contact Keywords"
        url="/contact"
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
            <ContactHero 
              breadcrumbItems={breadcrumbItems}
              pageTitle={pageTitle}
            />
          </ScrollAnimation>
          
          <ScrollAnimation>
            <ContactForm />
          </ScrollAnimation>

          <ScrollAnimation>
            <ContactInfo />
          </ScrollAnimation>

          <ScrollAnimation>
            <NewsletterSignup />
          </ScrollAnimation>
        </VStack>
      </Container> 
    </PageTransition>
  );
};

export default ContactTemplate;
