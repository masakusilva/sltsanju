import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  url?: string;
}

export default function SEO({ 
  title = 'Sanju Tours | Discover Sri Lanka', 
  description = 'Your trusted partner for authentic Sri Lankan experiences. We specialize in tailor-made tours that capture the essence of our island home.',
  keywords = 'Sri Lanka tours, travel Sri Lanka, Sanju Tours, Sri Lanka vacation, custom tours Sri Lanka',
  url = 'https://sanjutours.com/'
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
    </Helmet>
  );
}
