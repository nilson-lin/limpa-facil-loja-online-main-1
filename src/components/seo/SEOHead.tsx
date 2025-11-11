import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: object;
}

export const SEOHead = ({ 
  title, 
  description, 
  keywords = "produtos de limpeza, desinfetante, sabão, detergente, limpeza doméstica, higiene, casa limpa",
  canonicalUrl = "https://cleanmart.lovable.app",
  ogImage = "/placeholder.svg",
  structuredData 
}: SEOHeadProps) => {
  
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      metaDescription.setAttribute('content', description);
      document.head.appendChild(metaDescription);
    }

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      metaKeywords.setAttribute('content', keywords);
      document.head.appendChild(metaKeywords);
    }

    // Update canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', canonicalUrl);
      document.head.appendChild(canonicalLink);
    }

    // Update Open Graph meta tags
    const ogTags = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: ogImage },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:type', content: 'website' }
    ];

    ogTags.forEach(tag => {
      let ogElement = document.querySelector(`meta[property="${tag.property}"]`);
      if (ogElement) {
        ogElement.setAttribute('content', tag.content);
      } else {
        ogElement = document.createElement('meta');
        ogElement.setAttribute('property', tag.property);
        ogElement.setAttribute('content', tag.content);
        document.head.appendChild(ogElement);
      }
    });

    // Update Twitter meta tags
    const twitterTags = [
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage }
    ];

    twitterTags.forEach(tag => {
      let twitterElement = document.querySelector(`meta[name="${tag.name}"]`);
      if (twitterElement) {
        twitterElement.setAttribute('content', tag.content);
      } else {
        twitterElement = document.createElement('meta');
        twitterElement.setAttribute('name', tag.name);
        twitterElement.setAttribute('content', tag.content);
        document.head.appendChild(twitterElement);
      }
    });

  }, [title, description, keywords, canonicalUrl, ogImage]);

  return null;
};