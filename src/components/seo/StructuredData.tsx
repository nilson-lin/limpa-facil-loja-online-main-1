import { useEffect } from 'react';

interface ProductData {
  id: number | string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
}

interface StructuredDataProps {
  type: 'organization' | 'breadcrumb' | 'product' | 'localbusiness';
  data?: any;
  products?: ProductData[];
}

export const StructuredData = ({ type, data, products }: StructuredDataProps) => {
  useEffect(() => {
    let structuredData: any = {};

    switch (type) {
      case 'organization':
        structuredData = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "name": "CleanMart - N&S Produtos de Limpeza",
              "url": "https://cleanmart.lovable.app",
              "logo": {
                "@type": "ImageObject",
                "url": "https://cleanmart.lovable.app/placeholder.svg"
              },
              "description": "Loja online de produtos de limpeza de alta qualidade. Desinfetantes, sabões, detergentes e mais para manter sua casa sempre limpa.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Brasil",
                "addressCountry": "BR"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+55-11-99999-9999",
                "contactType": "Customer Service",
                "availableLanguage": "Portuguese"
              }
            }
          ]
        };
        break;

      case 'breadcrumb':
        structuredData = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Início",
              "item": "https://cleanmart.lovable.app"
            },
            {
              "@type": "ListItem", 
              "position": 2,
              "name": "Produtos de Limpeza",
              "item": "https://cleanmart.lovable.app#produtos"
            }
          ]
        };
        break;

      case 'product':
        if (products && products.length > 0) {
          structuredData = {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": products.map((product, index) => ({
              "@type": "Product",
              "position": index + 1,
              "name": product.name,
              "description": `${product.name} - Produto de limpeza de alta qualidade da categoria ${product.category}`,
              "image": "https://cleanmart.lovable.app/placeholder.svg",
              "offers": {
                "@type": "Offer",
                "price": product.price.toFixed(2),
                "priceCurrency": "BRL",
                "availability": "https://schema.org/InStock",
                "seller": {
                  "@type": "Organization",
                  "name": "CleanMart - N&S Produtos de Limpeza"
                }
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": product.rating,
                "reviewCount": product.reviews
              },
              "category": product.category
            }))
          };
        }
        break;

      case 'localbusiness':
        structuredData = {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "CleanMart - N&S Produtos de Limpeza",
          "description": "Loja especializada em produtos de limpeza de alta qualidade para casa e escritório",
          "url": "https://cleanmart.lovable.app",
          "telephone": "+55-11-99999-9999",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Brasil",
            "addressCountry": "BR"
          },
          "openingHours": "Mo-Fr 08:00-18:00, Sa 08:00-16:00",
          "priceRange": "$$",
          "servedCuisine": "Produtos de Limpeza"
        };
        break;
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    script.id = `structured-data-${type}`;

    // Remove existing script if any
    const existingScript = document.getElementById(`structured-data-${type}`);
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById(`structured-data-${type}`);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [type, data, products]);

  return null;
};