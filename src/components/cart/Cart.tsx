
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, MessageCircle, Copy } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { z } from 'zod';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart = ({ isOpen, onClose }: CartProps) => {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCart();
  const { toast } = useToast();

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const phoneSchema = z.string()
    .regex(/^\d{10,15}$/, 'Phone must be 10-15 digits')
    .transform(val => val.replace(/\D/g, ''));

  const validateWhatsAppPhone = (rawPhone: string): string => {
    const phoneResult = phoneSchema.safeParse(rawPhone.replace(/\D/g, ''));
    return phoneResult.success ? phoneResult.data : '5519994487409';
  };

  const sanitizeForWhatsApp = (text: string) => {
    return text
      .replace(/[\n\r]/g, ' ')
      .replace(/[*_~`]/g, '')
      .trim()
      .slice(0, 100);
  };

  const copyOrderToClipboard = async (message: string, phone: string) => {
    const fullText = `📱 WhatsApp: ${phone}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(fullText);
      toast({
        title: "✅ Copiado!",
        description: "Cole no WhatsApp para completar seu pedido.",
      });
    } catch (err) {
      // Fallback para navegadores sem clipboard API
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      
      toast({
        title: "✅ Copiado!",
        description: "Cole no WhatsApp para completar seu pedido.",
      });
    }
  };

  const handleWhatsAppCheckout = () => {
    const rawPhone = import.meta.env.VITE_WHATSAPP_PHONE || '5519994487409';
    const whatsappPhone = validateWhatsAppPhone(rawPhone);
    
    const message = `Olá! Gostaria de fazer um pedido:\n\n${
      items.map(item => 
        `• ${sanitizeForWhatsApp(item.name)} - Qtd: ${item.quantity} - ${formatCurrency(item.price * item.quantity)}`
      ).join('\n')
    }\n\n*Total: ${formatCurrency(getTotalPrice())}*\n\nPoderia me ajudar com o pedido?`;
    
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    const showFallbackOption = () => {
      toast({
        title: "Problema ao abrir WhatsApp?",
        description: "Clique abaixo para copiar seu pedido.",
        action: (
          <ToastAction altText="Copiar pedido" onClick={() => copyOrderToClipboard(message, whatsappPhone)}>
            <Copy className="h-4 w-4 mr-1" />
            Copiar
          </ToastAction>
        ),
        duration: 10000,
      });
    };
    
    if (isMobile) {
      // Tenta abrir o app nativo primeiro
      const appUrl = `whatsapp://send?phone=${whatsappPhone}&text=${encodeURIComponent(message)}`;
      window.location.href = appUrl;
      
      // Fallback para versão web após 1.5s se app não abrir
      setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 1500);
      
      toast({
        title: "Abrindo WhatsApp...",
        description: "Você será redirecionado em instantes.",
      });
    } else {
      // Desktop: tenta abrir em nova aba
      const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        // Fallback: cria link clicável
        const link = document.createElement('a');
        link.href = whatsappUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Mostra opção de copiar após tentativa
        setTimeout(() => {
          showFallbackOption();
        }, 2000);
      } else {
        toast({
          title: "Abrindo WhatsApp...",
          description: "Você será redirecionado para completar seu pedido.",
        });
      }
    }
  };

  if (items.length === 0) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Carrinho de Compras</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 1.5M7 13l1.5 1.5m7.5-1.5L19 19H7" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Carrinho vazio</h3>
            <p className="text-gray-600 mb-4">Adicione produtos para começar suas compras</p>
            <Button onClick={onClose}>Continuar Comprando</Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Carrinho de Compras ({items.length} {items.length === 1 ? 'item' : 'itens'})</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto py-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 py-4">
                <img
                  src={item.image}
                  alt={item.name}
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                    {item.name}
                  </h4>
                  <p className="text-lg font-semibold text-blue-600 mt-1">
                    {formatCurrency(item.price)}
                  </p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <div className="flex items-center border rounded-lg">
                    <Button
                      aria-label="Diminuir quantidade"
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => {
                        if (item.quantity > 1) {
                          updateQuantity(item.id, item.quantity - 1);
                        } else {
                          removeItem(item.id);
                        }
                      }}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <Button
                      aria-label="Aumentar quantidade"
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    aria-label="Remover item"
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatCurrency(getTotalPrice())}
              </span>
            </div>
            
            <Separator />
            
            <Button 
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              size="lg"
              onClick={handleWhatsAppCheckout}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Finalizar pelo WhatsApp
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={onClose}
            >
              Continuar Comprando
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
