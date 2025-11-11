import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageCircle } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-gray-900 text-white" id="contato">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">N&amp;S Produtos de Limpeza.</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Sua loja especializada em produtos de limpeza de alta qualidade. 
              Oferecemos soluções completas para manter sua casa sempre impecável, 
              com preços justos e atendimento personalizado.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors cursor-pointer">
                <Facebook className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors cursor-pointer">
                <Instagram className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-center w-10 h-10 bg-green-600 rounded-full hover:bg-green-700 transition-colors cursor-pointer">
                <MessageCircle className="h-5 w-5" />
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Início</a></li>
              <li><a href="#produtos" className="text-gray-300 hover:text-blue-400 transition-colors">Produtos</a></li>
              <li><a href="#categorias" className="text-gray-300 hover:text-blue-400 transition-colors">Categorias</a></li>
              <li><a href="#sobre" className="text-gray-300 hover:text-blue-400 transition-colors">Sobre Nós</a></li>
              <li><a href="#contato" className="text-gray-300 hover:text-blue-400 transition-colors">Contato</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="mb-4">
                <p className="text-blue-400 font-semibold mb-2">Proprietários</p>
                <p className="text-gray-300">Nilson e Sônia</p>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">(19) 997574-251</span>
              </div>
              <div className="flex items-center">
                <MessageCircle className="h-5 w-5 text-green-400 mr-3" />
                <span className="text-gray-300">(19) 99448-7409</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">Nilson.l@hotmail.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">Mogi Mirim, SP</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">Seg-Sex: 8h-18h</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 N&amp;L. Todos os direitos reservados.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};