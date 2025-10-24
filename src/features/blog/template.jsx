import {
  VStack, 
  Container, 
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';
import NewsletterSignup from '../../components/NewsletterSignup';

import BlogHero from './components/BlogHero';
import BlogListing from './components/BlogListing';

import { blogPostsData } from "../../data/blogPostsData.js"

const AllPosts = blogPostsData;

const BlogTemplate = () => {
  
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ];

  const pageTitle = "Blog Posts";

  return (
    <PageTransition>
      <SEO 
        title="Blog"
        description="Blog description."
        keywords="Blog Keywords"
        url="/blog"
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
            <BlogHero 
              breadcrumbItems={breadcrumbItems}
              pageTitle={pageTitle}
            />
          </ScrollAnimation>
                    
          <ScrollAnimation>
            <BlogListing 
              allBlogPosts={AllPosts} 
            />
          </ScrollAnimation>
          
          <ScrollAnimation>
            <NewsletterSignup />
          </ScrollAnimation>
        </VStack>
      </Container>
    </PageTransition>
  );
};

export default BlogTemplate;
