import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-products.webp';

export const Hero = () => {
  return (
    <section className="w-full" role="banner">
      {/* Hero Image */}
      <div className="w-full">
        <img 
          src={heroImage} 
          alt="Mais de 100 produtos Kitlar de limpeza" 
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </div>
      
      {/* Hero Content */}
      <div className="bg-gradient-to-br from-secondary/30 to-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="lg:w-2/3">
              <div className="flex items-center mb-4">
                <Sparkles className="h-6 w-6 text-primary mr-2" aria-hidden="true" />
                <span className="text-primary font-semibold">Casa sempre limpa</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Produtos de 
                <span className="text-primary"> Limpeza</span>
                <br />
                Para Sua Casa
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Descubra nossa linha completa de produtos de limpeza de alta qualidade. 
                Deixe sua casa impecável com praticidade e economia.
              </p>
            </div>
            <nav className="flex flex-col sm:flex-row gap-4" role="navigation" aria-label="Ações principais">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                aria-label="Ver todos os produtos de limpeza disponíveis"
              >
                Ver Produtos
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="font-semibold"
                aria-label="Entrar em contato via WhatsApp"
              >
                Falar no WhatsApp
              </Button>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};