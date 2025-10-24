import { useParams } from 'react-router-dom';
import { 
  Box, 
  VStack, 
  Container 
} from '@chakra-ui/react';

import ScrollAnimation from '../../components/ScrollAnimation';
import PageTransition from '../../components/PageTransition';
import SEO from '../../components/SEO';

import BlogPostHero from './components/BlogPostHero';
import BlogPostContent from './components/BlogPostContent';
import NewsletterSignup from '../../components/NewsletterSignup';
import RelatedPosts from './components/RelatedPosts';

import { blogPostsData } from '../../data/blogPostsData';

const AllblogPosts = blogPostsData;

const BlogPostDetailsTemplate = () => {
  const { id } = useParams();
  
  const post = AllblogPosts.find(post => post.id === parseInt(id))
  
  if (!post) {
    return <Box>Loading...</Box>;
  }

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    // { name: post.title, path: `/blog/${id}` },
    { name: "Post", path: `/blog/${id}` },
  ];

  const pageTitle = "Article Details";

  return (
    <PageTransition>
      <SEO 
        title="Blog Post"
        description="Blog Post description."
        keywords="Blog Post Keywords"
        url="/blog/:id"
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
            <BlogPostHero 
              breadcrumbItems={breadcrumbItems}
              pageTitle={pageTitle}
              post={post} 
            />
          </ScrollAnimation>
          
          <ScrollAnimation>
            <BlogPostContent 
              post={post}
            />
          </ScrollAnimation>

          <ScrollAnimation>
            <RelatedPosts 
              currentPostId={post.id}
              category={post.category}
              tags={post.tags}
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

export default BlogPostDetailsTemplate;