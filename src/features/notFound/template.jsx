import { 
    VStack, 
    Container, 
  } from '@chakra-ui/react';
  
  import ScrollAnimation from '../../components/ScrollAnimation';
  import PageTransition from '../../components/PageTransition';
  import SEO from '../../components/SEO';
  
  import NotFoundContent from './components/NotFoundContent';

  const NotFoundTemplate = () => {
    const pageTitle = "404 Error";
    const breadcrumbItems = [
      { name: 'Home', path: '/' },
      { name: 'Not Found', path: '/not-found' },
    ];
  
    return (
      <PageTransition>
        <SEO 
          title="Not Found"
          description="Not Found description."
          keywords="Not, Found Keywords"
          url="/not-found"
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
              <NotFoundContent 
                breadcrumbItems={breadcrumbItems}
                pageTitle={pageTitle}
              />
            </ScrollAnimation>
          </VStack>
        </Container> 
      </PageTransition>
    );
  };
  
  export default NotFoundTemplate;