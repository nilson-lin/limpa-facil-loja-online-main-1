import { useState } from 'react';
import { Search, ShoppingCart, Menu, X, LogIn, LogOut, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
interface HeaderProps {
  onCartClick: () => void;
}
export const Header = ({
  onCartClick
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCart();
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  return (
    <header className="bg-white shadow-md sticky top-0 z-50" role="banner">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-600" role="img" aria-label="CleanMart - N&S Produtos de Limpeza">
              CleanMart
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-lg mx-8" role="search">
            <div className="relative w-full">
              <label htmlFor="search-desktop" className="sr-only">
                Buscar produtos de limpeza
              </label>
              <input 
                type="search" 
                id="search-desktop"
                placeholder="Buscar produtos de limpeza..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Campo de busca para produtos de limpeza" 
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" aria-hidden="true" />
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6" role="navigation" aria-label="Menu principal">
            <ul className="flex items-center space-x-6" role="menubar">
              <li role="none">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Início</a>
              </li>
              <li role="none">
                <a href="#produtos" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Produtos</a>
              </li>
              <li role="none">
                <a href="#categorias" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Categorias</a>
              </li>
              <li role="none">
                <a href="#sobre" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Sobre</a>
              </li>
              <li role="none">
                <a href="#contato" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Contato</a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center space-x-4">
            {isAdmin && (
              <div className="hidden md:flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-md">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-primary">Admin</span>
              </div>
            )}
            
            {user ? (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={signOut}
                className="hidden md:flex gap-2"
                aria-label="Sair da conta"
              >
                <LogOut className="h-4 w-4" />
                Sair
              </Button>
            ) : (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/auth')}
                className="hidden md:flex gap-2"
                aria-label="Fazer login"
              >
                <LogIn className="h-4 w-4" />
                Entrar
              </Button>
            )}
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onCartClick} 
              className="relative"
              aria-label={`Carrinho de compras ${itemCount > 0 ? `com ${itemCount} items` : 'vazio'}`}
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              {itemCount > 0 && (
                <span 
                  className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                  aria-label={`${itemCount} items no carrinho`}
                >
                  {itemCount}
                </span>
              )}
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="md:hidden" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        <div className="md:hidden pb-4" role="search">
          <div className="relative">
            <label htmlFor="search-mobile" className="sr-only">
              Buscar produtos de limpeza
            </label>
            <input 
              type="search" 
              id="search-mobile"
              placeholder="Buscar produtos..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Campo de busca mobile para produtos de limpeza" 
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" aria-hidden="true" />
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200 pt-4" role="navigation" aria-label="Menu mobile">
            <ul className="flex flex-col space-y-3" role="menubar">
              <li role="none">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Início</a>
              </li>
              <li role="none">
                <a href="#produtos" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Produtos</a>
              </li>
              <li role="none">
                <a href="#categorias" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Categorias</a>
              </li>
              <li role="none">
                <a href="#sobre" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Sobre</a>
              </li>
              <li role="none">
                <a href="#contato" className="text-gray-700 hover:text-blue-600 transition-colors" role="menuitem">Contato</a>
              </li>
              <li role="none" className="pt-3 border-t border-gray-200">
                {user ? (
                  <div className="space-y-2">
                    {isAdmin && (
                      <div className="flex items-center gap-2 px-3 py-2 bg-primary/10 rounded-md">
                        <Shield className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">Administrador</span>
                      </div>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={signOut}
                      className="w-full justify-start gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Sair
                    </Button>
                  </div>
                ) : (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      navigate('/auth');
                      setIsMenuOpen(false);
                    }}
                    className="w-full justify-start gap-2"
                  >
                    <LogIn className="h-4 w-4" />
                    Entrar
                  </Button>
                )}
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};