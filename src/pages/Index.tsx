import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/home/Hero';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { Categories } from '@/components/home/Categories';
import { Testimonials } from '@/components/home/Testimonials';
import { Footer } from '@/components/layout/Footer';
import { Cart } from '@/components/cart/Cart';
import { StructuredData } from '@/components/seo/StructuredData';
import { SEOHead } from '@/components/seo/SEOHead';
import { SEOBreadcrumb } from '@/components/seo/Breadcrumb';
const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const breadcrumbItems = [
    { name: 'Início', href: '/' }
  ];

  return (
    <>
      <SEOHead 
        title="CleanMart - Produtos de Limpeza para Sua Casa | N&S Produtos de Limpeza"
        description="Loja online de produtos de limpeza de alta qualidade. Desinfetantes, sabões, detergentes e mais para manter sua casa sempre limpa. Entrega rápida e preços especiais."
        keywords="produtos de limpeza, desinfetante, sabão, detergente, limpeza doméstica, higiene, casa limpa, álcool perfumado, água sanitária, lava louças"
      />
      
      <StructuredData type="organization" />
      <StructuredData type="breadcrumb" />
      <StructuredData type="localbusiness" />
      
      <div className="min-h-screen bg-background">
        <Header onCartClick={toggleCart} />
        
        <main role="main">
          <div className="container mx-auto px-4 py-4">
            <SEOBreadcrumb items={breadcrumbItems} currentPage="Produtos de Limpeza" />
          </div>
          
          <Hero />
          <Categories />
          <FeaturedProducts />
          <Testimonials />
        </main>
        
        <Footer />
        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </>
  );
};
export default Index;