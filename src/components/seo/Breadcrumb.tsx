import { 
  Breadcrumb, 
  BreadcrumbList, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '@/components/ui/breadcrumb';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface SEOBreadcrumbProps {
  items: BreadcrumbItem[];
  currentPage: string;
}

export const SEOBreadcrumb = ({ items, currentPage }: SEOBreadcrumbProps) => {
  return (
    <nav aria-label="Navegação estrutural" className="mb-6">
      <Breadcrumb>
        <BreadcrumbList>
          {items.map((item, index) => (
            <div key={index} className="flex items-center">
              <BreadcrumbItem>
                <BreadcrumbLink 
                  href={item.href || '#'} 
                  className="text-muted-foreground hover:text-foreground"
                  aria-label={`Navegar para ${item.name}`}
                >
                  {item.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </div>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage className="font-medium text-foreground">
              {currentPage}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </nav>
  );
};