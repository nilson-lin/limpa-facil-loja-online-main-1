import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
const testimonials = [{
  id: 1,
  name: 'Maria Silva',
  location: 'Mogi Mirim, SP',
  rating: 5,
  comment: 'Produtos de excelente qualidade! Minha casa fica impecável e os preços são muito bons. Recomendo!',
  avatar: 'https://ui-avatars.com/api/?name=Maria+Silva&background=0D8ABC&color=fff'
}, {
  id: 2,
  name: 'Ana Costa',
  location: 'Holambra, SP',
  rating: 5,
  comment: 'Atendimento perfeito e entrega rápida. Os produtos chegaram bem embalados e funcionam muito bem.',
  avatar: 'https://ui-avatars.com/api/?name=Ana+Costa&background=0D8ABC&color=fff'
}, {
  id: 3,
  name: 'Carla Oliveira',
  location: 'Mogi Guaçu, SP',
  rating: 5,
  comment: 'Já sou cliente há mais de 6 meses. Produtos de qualidade e preços justos. Super recomendo!',
  avatar: 'https://ui-avatars.com/api/?name=Carla+Oliveira&background=0D8ABC&color=fff'
}];
export const Testimonials = () => {
  return (
    <section className="py-16 bg-secondary/30" id="depoimentos" role="region" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h2 id="testimonials-heading" className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            O que nossas clientes dizem
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Depoimentos reais de quem já confia na qualidade dos nossos produtos
          </p>
        </header>
        
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8" role="list">
          {testimonials.map(testimonial => (
            <li key={testimonial.id}>
              <article>
                <Card className="hover:shadow-lg transition-shadow duration-300 h-full">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-center mb-4">
                      <Quote className="h-8 w-8 text-primary opacity-50" aria-hidden="true" />
                    </div>
                    
                    <div className="flex items-center mb-4" aria-label={`Avaliação ${testimonial.rating} de 5 estrelas`}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-amber-400 fill-current" aria-hidden="true" />
                      ))}
                      <span className="sr-only">{testimonial.rating} de 5 estrelas</span>
                    </div>
                    
                    <blockquote className="text-muted-foreground mb-6 italic flex-grow">
                      "{testimonial.comment}"
                    </blockquote>
                    
                    <footer className="flex items-center mt-auto">
                      <img 
                        src={testimonial.avatar} 
                        alt={`Foto de perfil de ${testimonial.name}`} 
                        className="w-12 h-12 rounded-full object-cover mr-4"
                        loading="lazy"
                      />
                      <div>
                        <cite className="font-semibold text-foreground not-italic">
                          {testimonial.name}
                        </cite>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.location}
                        </div>
                      </div>
                    </footer>
                  </CardContent>
                </Card>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
