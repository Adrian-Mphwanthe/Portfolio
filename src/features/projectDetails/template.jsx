
import { useParams } from 'react-router-dom';
import { 
  Box, 
  VStack, 
  Container 
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';
import ProjectCTA  from '../../components/ProjectCTA';

import ProjectHero from './components/ProjectHero';
import ProjectContent from './components/ProjectContent';

import { projectsData } from '../../data/projectsData'
import RelatedProjects from './components/RelatedProjects';

const AllProjects = projectsData;

const ProjectDetailsTemplate = () => {
  const { id } = useParams();
  
  const project = AllProjects.find(project => project.id === parseInt(id))
  
  if (!project) {
    return <Box>Loading...</Box>;
  }

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    // { name: project.title, path: `/projects/${id}` },
    { name: "Project Details", path: `/projects/${id}` },
  ];

  const pageTitle = "Project Details";
  return (
    <PageTransition>
      <SEO 
        title="Project Details"
        description="Project description."
        keywords="Blog Keywords"
        url="/projects/:id"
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
            <ProjectHero 
              breadcrumbItems={breadcrumbItems}
              pageTitle={pageTitle}
              project={project} 
            />
          </ScrollAnimation>

          <ScrollAnimation>
            <ProjectContent project={project} />
          </ScrollAnimation>

          <ScrollAnimation>
            <RelatedProjects 
              currentProjectId={project.id}
              maxProjects={4}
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

export default ProjectDetailsTemplate;