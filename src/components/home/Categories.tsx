
import { Card, CardContent } from '@/components/ui/card';
import { Droplets, Home, Shirt, Car } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Limpeza Geral',
    description: 'Multiuso, desinfetantes e sanitizantes',
    icon: Home,
    color: 'bg-primary/10 text-primary',
    count: '25+ produtos'
  },
  {
    id: 2,
    name: 'Banheiro',
    description: 'Limpa azulejos, desentupidores e mais',
    icon: Droplets,
    color: 'bg-secondary text-secondary-foreground',
    count: '18+ produtos'
  },
  {
    id: 3,
    name: 'Roupas',
    description: 'Sabão em pó, amaciantes e alvejantes',
    icon: Shirt,
    color: 'bg-accent text-accent-foreground',
    count: '22+ produtos'
  },
  {
    id: 4,
    name: 'Automotivo',
    description: 'Cera, shampoo e pneu pretinho',
    icon: Car,
    color: 'bg-muted text-muted-foreground',
    count: '1 produtos'
  }
];

export const Categories = () => {
  return (
    <section className="py-16 bg-secondary/30" id="categorias" aria-labelledby="categories-heading">
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h2 id="categories-heading" className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Nossas Categorias
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Encontre exatamente o que precisa para manter sua casa sempre limpa e organizada
          </p>
        </header>
        
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <li key={category.id}>
                <article className="h-full">
                  <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group h-full">
                    <CardContent className="p-6 text-center h-full flex flex-col">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${category.color} mb-4 group-hover:scale-110 transition-transform duration-300`} aria-hidden="true">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground mb-3 flex-grow">
                        {category.description}
                      </p>
                      <span className="text-sm text-primary font-medium" aria-label={`${category.count} disponíveis na categoria ${category.name}`}>
                        {category.count}
                      </span>
                    </CardContent>
                  </Card>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
