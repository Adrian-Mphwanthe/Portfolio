import { 
  VStack, 
  Container,  
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';
import ProjectCTA from '../../components/ProjectCTA';

import ProjectsHero from './components/ProjectsHero';
import ProjectListing from './components/ProjectListing';

import { projectsData } from '../../data/projectsData'

const allProjects = projectsData;

const ProjectsTemplate = () => {
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ];

  const pageTitle = "All Projects";

  return (
    <PageTransition>
      <SEO 
        title="Projects"
        description="Projects Page Description"
        keywords="Projects Page Keywords"
        url="/projects"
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
            <ProjectsHero 
              breadcrumbItems={breadcrumbItems}
              pageTitle={pageTitle}
            />
          </ScrollAnimation>
          
          <ScrollAnimation>
            <ProjectListing 
              allProjects={allProjects}
            />
          </ScrollAnimation>
          
          <ScrollAnimation>
            <ProjectCTA />
          </ScrollAnimation>
        </VStack>
      </Container>
    </PageTransition>
  );
};

export default ProjectsTemplate;