import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { productSchema } from '@/hooks/useProducts';

interface ProductData {
  name: string;
  price: number;
  original_price: number | null;
  category: string;
  description: string;
  badge: string | null;
  imagePath: string;
}

const productsToAdd: ProductData[] = [
  // Água Sanitária
  { name: 'Água Sanitária 5L', price: 12.90, original_price: null, category: 'Sanitário', description: 'Água sanitária 5 litros para limpeza e desinfecção', badge: null, imagePath: 'Agua Sanitária 5L.jpg' },
  { name: 'Água Sanitária 2L', price: 6.90, original_price: null, category: 'Sanitário', description: 'Água sanitária 2 litros para limpeza e desinfecção', badge: null, imagePath: 'Agua sanitaria 2L.jpg' },
  
  // Álcool
  { name: 'Álcool Líquido 46% 1L', price: 8.90, original_price: null, category: 'Álcool', description: 'Álcool líquido 46% para limpeza doméstica', badge: null, imagePath: 'Alcool liquido 46% 1L.jpg' },
  { name: 'Álcool Perfumado Dovar 2L', price: 14.90, original_price: null, category: 'Álcool', description: 'Álcool perfumado Dovar 2 litros', badge: null, imagePath: 'Alcool dovar 2L.jpg' },
  { name: 'Álcool Perfumado Intenso 2L', price: 14.90, original_price: null, category: 'Álcool', description: 'Álcool perfumado Intenso 2 litros', badge: null, imagePath: 'Alcool intenso 2L.jpg' },
  { name: 'Álcool Perfumado Dovar 5L', price: 32.90, original_price: null, category: 'Álcool', description: 'Álcool perfumado Dovar 5 litros', badge: 'Promoção', imagePath: 'Alcool perfumado Dovar 5L (1).jpg' },
  { name: 'Álcool Perfumado Intenso 5L', price: 32.90, original_price: null, category: 'Álcool', description: 'Álcool perfumado Intenso 5 litros', badge: 'Promoção', imagePath: 'Alcool perfumado Intenso 5L.jpg' },
  
  // Alvejante
  { name: 'Alvejante Color Plus 5L', price: 18.90, original_price: 22.90, category: 'Lava Roupas', description: 'Alvejante Color Plus 5 litros para roupas coloridas', badge: 'Promoção', imagePath: 'Alvejante Color plus 5L.jpg' },
  { name: 'Alvejante Color Plus 2L', price: 9.90, original_price: null, category: 'Lava Roupas', description: 'Alvejante Color Plus 2 litros para roupas coloridas', badge: null, imagePath: 'Alvejante color plus 2L (1).jpg' },
  
  // Amaciantes
  { name: 'Amaciante Soft 5L', price: 22.90, original_price: 26.90, category: 'Amaciante', description: 'Amaciante de roupas Soft 5 litros', badge: 'Destaque', imagePath: 'Amaciante de Roupas Soft 5L.jpg' },
  { name: 'Amaciante Vinaglow 5L', price: 22.90, original_price: null, category: 'Amaciante', description: 'Amaciante de roupas Vinaglow 5 litros', badge: 'Novo', imagePath: 'Amaciante de Roupas Vinaglow 5L.jpg' },
  { name: 'Amaciante Vinaglow 2L', price: 11.90, original_price: null, category: 'Amaciante', description: 'Amaciante de roupas Vinaglow 2 litros', badge: null, imagePath: 'Amaciante de rolpas vinaglow 2L.jpg' },
  { name: 'Amaciante Kitlar Dunas 1L', price: 7.90, original_price: null, category: 'Amaciante', description: 'Amaciante concentrado Kitlar Dunas 1 litro', badge: null, imagePath: 'Amaciante kitlar dunas 1L.jpg' },
  { name: 'Amaciante Kitlar Soft 2L', price: 11.90, original_price: null, category: 'Amaciante', description: 'Amaciante Kitlar Soft 2 litros', badge: null, imagePath: 'Amaciante kitlar soft 2L.jpg' },
  { name: 'Amaciante Vinaglow 2L Extra', price: 11.90, original_price: null, category: 'Amaciante', description: 'Amaciante Vinaglow 2 litros', badge: null, imagePath: 'Amaciante vinaglow 2L.jpg' },
  
  // Acessórios
  { name: 'Aplicador Gel Sanitário', price: 15.90, original_price: null, category: 'Acessórios', description: 'Aplicador para gel sanitário', badge: null, imagePath: 'Aplicador gel sanitario.jpg' },
  { name: 'Esponja Limpa Piso', price: 4.90, original_price: null, category: 'Acessórios', description: 'Esponja para limpeza de pisos', badge: null, imagePath: 'Esponja limpa piso .jpg' },
  { name: 'Pano Microfibra', price: 8.90, original_price: null, category: 'Acessórios', description: 'Pano de microfibra para limpeza', badge: null, imagePath: 'pano microfibra.jpg' },
  { name: 'Pano Extra', price: 6.90, original_price: null, category: 'Acessórios', description: 'Pano de chão extra resistente', badge: null, imagePath: 'Pano  extra.jpg' },
  
  // Limpadores Especiais
  { name: 'Ativado LS 5L', price: 28.90, original_price: null, category: 'Limpador', description: 'Ativado LS 5 litros para limpeza pesada', badge: null, imagePath: 'Ativado Ls 5L.jpg' },
  { name: 'Bicarbonato 1kg', price: 9.90, original_price: null, category: 'Outros', description: 'Bicarbonato de sódio 1kg multiuso', badge: null, imagePath: 'Bicarbonato 1k.jpg' },
  
  // Ceras e Acabamento
  { name: 'Cera Acrílica Premium 2L', price: 24.90, original_price: 28.90, category: 'Limpador', description: 'Cera acrílica premium 2 litros para acabamento', badge: 'Destaque', imagePath: 'Cera acrílica Premium 2L.jpg' },
  { name: 'Cera Automotiva 2L', price: 29.90, original_price: null, category: 'Limpador', description: 'Cera automotiva com teflon 2 litros', badge: null, imagePath: 'Cera automotiva 2L.png' },
  { name: 'Seladora Premium 2L', price: 26.90, original_price: null, category: 'Limpador', description: 'Seladora premium 2 litros para pisos', badge: null, imagePath: 'Seladora Premium 2L.jpg' },
  
  // Clareadores
  { name: 'Clareador de Piso 5L', price: 19.90, original_price: null, category: 'Limpador', description: 'Clareador de piso 5 litros', badge: null, imagePath: 'Clareador de piso 5l.jpg' },
  { name: 'Clareador de Piso 2L', price: 9.90, original_price: null, category: 'Limpador', description: 'Clareador de piso 2 litros', badge: null, imagePath: 'Claredor de piso 2L.png' },
  
  // Cloro
  { name: 'Cloro Gel 5L', price: 21.90, original_price: null, category: 'Sanitário', description: 'Detergente clorado gel 5 litros', badge: null, imagePath: 'Cloro Gel 5L.jpg' },
  { name: 'Cloro Líquido 5L', price: 18.90, original_price: null, category: 'Sanitário', description: 'Cloro líquido 5 litros para desinfecção', badge: null, imagePath: 'Cloro Líquido 5L.jpg' },
  { name: 'Cloro Gel 2L', price: 10.90, original_price: null, category: 'Sanitário', description: 'Detergente clorado gel 2 litros', badge: null, imagePath: 'Cloro gel 2L.png' },
  { name: 'Cloro Líquido 2L', price: 8.90, original_price: null, category: 'Sanitário', description: 'Cloro líquido 2 litros', badge: null, imagePath: 'Cloro liquido 2L.png' },
  
  // Desencrustantes e Desengordurantes
  { name: 'Desencrustante Desencrush 5L', price: 32.90, original_price: null, category: 'Limpador', description: 'Desencrustante ácido 5 litros', badge: null, imagePath: 'Desencrustante Desencrush 5L.jpg' },
  { name: 'Desencrustante Desencrush 2L', price: 15.90, original_price: null, category: 'Limpador', description: 'Desencrustante ácido 2 litros', badge: null, imagePath: 'Desencrustante Desencrush 2L.jpg' },
  { name: 'Desencrustante Ácido 2L', price: 15.90, original_price: null, category: 'Limpador', description: 'Desencrustante ácido desencrush 2 litros', badge: null, imagePath: 'Desencrustante Ácido desencrush 2L.jpg' },
  { name: 'Desengordurante Max 5L', price: 24.90, original_price: null, category: 'Limpador', description: 'Desengordurante Max 5 litros', badge: null, imagePath: 'Desengordurante max 5L.jpg' },
  { name: 'Desengordurante Max 2L', price: 12.90, original_price: null, category: 'Limpador', description: 'Desengordurante Max 2 litros', badge: null, imagePath: 'Desengordurante max 2L.png' },
  
  // Desinfetantes
  { name: 'Desinfetante Algas Marinhas 5L', price: 16.90, original_price: null, category: 'Desinfetante', description: 'Desinfetante aroma algas marinhas 5 litros', badge: null, imagePath: 'Desinfefante Algas Marinhas 5L.jpg' },
  { name: 'Desinfetante Floralis 5L', price: 16.90, original_price: null, category: 'Desinfetante', description: 'Desinfetante aroma floralis 5 litros', badge: null, imagePath: 'Desinfetante Floralis 5L.jpg' },
  
  // Difusores e Aromas
  { name: 'Difusor Chá Branco', price: 19.90, original_price: null, category: 'Aromas', description: 'Difusor de ambientes aroma chá branco', badge: 'Novo', imagePath: 'Difusor cha branco .jpg' },
  { name: 'Difusor Lavanda', price: 19.90, original_price: null, category: 'Aromas', description: 'Difusor de ambientes aroma lavanda', badge: 'Novo', imagePath: 'Difusor lavanda .png' },
  { name: 'Odorizante Chá Branco', price: 12.90, original_price: null, category: 'Aromas', description: 'Odorizante spray chá branco', badge: null, imagePath: 'Odorizando cha branco .jpg' },
  { name: 'Odorizante Lavanda', price: 12.90, original_price: null, category: 'Aromas', description: 'Odorizante spray lavanda', badge: null, imagePath: 'Odorizando lavanda .jpg' },
  
  // Lava Louças
  { name: 'Lava Louças Maçã 5L', price: 18.90, original_price: null, category: 'Lava Louças', description: 'Detergente lava louças aroma maçã 5 litros', badge: null, imagePath: 'Lava Louças maça 5L.jpg' },
  { name: 'Lava Louças Neutro 5L', price: 17.90, original_price: null, category: 'Lava Louças', description: 'Detergente lava louças neutro 5 litros', badge: null, imagePath: 'Lava Louças neutro 5L.jpg' },
  { name: 'Lava Louças Neutro 2L', price: 8.90, original_price: null, category: 'Lava Louças', description: 'Detergente lava louças neutro 2 litros', badge: null, imagePath: 'Lava Louças neutro 2L.jpg' },
  
  // Lava Roupas
  { name: 'Lava Roupas Baby 1L', price: 9.90, original_price: null, category: 'Lava Roupas', description: 'Sabão líquido baby 1 litro para roupas delicadas', badge: null, imagePath: 'Lava Roupas Baby 1L.jpg' },
  { name: 'Lava Roupas Max 5L', price: 26.90, original_price: 29.90, category: 'Lava Roupas', description: 'Lava roupas Max 5 litros alto poder de limpeza', badge: 'Destaque', imagePath: 'Lava Roupas Max 5L.jpg' },
  { name: 'Lava Roupas Superação 5L', price: 26.90, original_price: null, category: 'Lava Roupas', description: 'Lava roupas Superação 5 litros', badge: null, imagePath: 'Lava Roupas Superação 5L.jpg' },
  { name: 'Lava Roupas Vinaglow 5L', price: 24.90, original_price: null, category: 'Lava Roupas', description: 'Lava roupas Vinaglow 5 litros', badge: null, imagePath: 'Lava Roupas Vinaglow 5L.jpg' },
  { name: 'Lava Roupas Vinaglow 2L', price: 12.90, original_price: null, category: 'Lava Roupas', description: 'Lava roupas Vinaglow 2 litros', badge: null, imagePath: 'Lava Roupas Vinaglow 2L.jpg' },
  { name: 'Lava Roupas Coco 5L', price: 24.90, original_price: null, category: 'Lava Roupas', description: 'Lava roupas aroma coco 5 litros', badge: null, imagePath: 'Lava Roupas coco 5L.jpg' },
  { name: 'Lava Roupas Coco 2L', price: 12.90, original_price: null, category: 'Lava Roupas', description: 'Lava roupas aroma coco 2 litros', badge: null, imagePath: 'Lava roupas coco 2L.jpg' },
  { name: 'Lava Roupas Super Concentrado 1L', price: 11.90, original_price: null, category: 'Lava Roupas', description: 'Lava roupas super concentrado 1 litro', badge: null, imagePath: 'Lava roupas super concentrado 1L.jpg' },
  
  // Limpa Pisos
  { name: 'Limpa Piso Brilho Max 5L', price: 19.90, original_price: null, category: 'Limpador', description: 'Limpa piso Brilho Max 5 litros', badge: null, imagePath: 'Limpa piso brilho Max 5L.jpg' },
  { name: 'Limpa Piso Gel Canforado 2L', price: 11.90, original_price: null, category: 'Limpador', description: 'Limpa piso gel canforado 2 litros', badge: null, imagePath: 'Limpa piso gel canforado 2L.jpg' },
  
  // Limpadores Perfumados
  { name: 'Limpador Perfumado Flowers 5L', price: 22.90, original_price: null, category: 'Limpador', description: 'Limpador perfumado Flowers 5 litros', badge: null, imagePath: 'Limpador Perfumado Flowers 5L.jpg' },
  { name: 'Limpador Perfumado Chá Branco 5L', price: 22.90, original_price: null, category: 'Limpador', description: 'Limpador perfumado chá branco 5 litros', badge: null, imagePath: 'Limpador Perfumado chá branco 5L.jpg' },
  { name: 'Limpador Perfumado Lavanda 2L', price: 11.90, original_price: null, category: 'Limpador', description: 'Limpador perfumado lavanda 2 litros', badge: null, imagePath: 'Limpador perfumado lavanda 2L.jpg' },
  { name: 'Limpador com Querosene 1L', price: 9.90, original_price: null, category: 'Limpador', description: 'Limpador perfumado com querosene 1 litro', badge: null, imagePath: 'Limpador com Querosene perfumado 1L.jpg' },
  
  // Mega Z
  { name: 'Mega Z 1L', price: 14.90, original_price: null, category: 'Limpador', description: 'Limpador multiuso Mega Z 1 litro', badge: null, imagePath: 'Mega Z 1L.jpg' },
  
  // Multi-uso
  { name: 'Multi-uso Flotador Bicarbonato 5L', price: 24.90, original_price: null, category: 'Limpador', description: 'Multi-uso Flotador poder do bicarbonato 5 litros', badge: null, imagePath: 'Mult - uso Flotador poder bicarbonato 5L.jpg' },
  { name: 'Multi-uso Flotador Bicarbonato 2L', price: 12.90, original_price: null, category: 'Limpador', description: 'Multi-uso Flotador poder do bicarbonato 2 litros', badge: null, imagePath: 'Mult - uso Flotador poder bicarbonato 2L.jpg' },
  { name: 'Multi-uso Querosene Fusion 2L', price: 13.90, original_price: null, category: 'Limpador', description: 'Multi-uso com querosene Fusion 2 litros', badge: null, imagePath: 'Mult - uso querosene fusion 2L.jpg' },
  
  // Pinho
  { name: 'Pinho Max 5L', price: 18.90, original_price: null, category: 'Limpador', description: 'Desinfetante Pinho Max 5 litros', badge: null, imagePath: 'Pinho Max 5L.jpg' },
  
  // Querosene Perfumado
  { name: 'Querosene Perfumado Lavanda 1L', price: 9.90, original_price: null, category: 'Limpador', description: 'Querosene perfumado lavanda 1 litro', badge: null, imagePath: 'Querosene perfumado lavanda 1L.jpg' },
  
  // Removedores
  { name: 'Remove Fácil 5L', price: 28.90, original_price: null, category: 'Limpador', description: 'Removedor multiuso Remove Fácil 5 litros', badge: null, imagePath: 'Remove fácil 5L.jpg' },
  { name: 'Removedor Remove Fácil 2L', price: 14.90, original_price: null, category: 'Limpador', description: 'Removedor Remove Fácil 2 litros', badge: null, imagePath: 'Removedor remove fácil 2L.jpg' },
  
  // Sabonete
  { name: 'Sabonete Líquido Chá Branco 500ml', price: 12.90, original_price: null, category: 'Sabonete', description: 'Sabonete líquido chá branco 500ml', badge: null, imagePath: 'Sabonete liquido cha branco 500ml.jpg' },
  
  // Sabão com Querosene
  { name: 'Sabão Querosene 5L', price: 24.90, original_price: null, category: 'Sabão', description: 'Sabão com querosene 5 litros', badge: null, imagePath: 'Sabão Querosene 5L.jpg' },
  
  // Tira Manchas
  { name: 'Tira Manchas Poder O2', price: 16.90, original_price: null, category: 'Lava Roupas', description: 'Tira manchas com poder do O2 420g', badge: null, imagePath: 'Tira manchas poder O2.jpg' },
  
  // Soda
  { name: 'Soda 1L', price: 7.90, original_price: null, category: 'Outros', description: 'Soda cáustica líquida 1 litro', badge: null, imagePath: 'soda 1L.jpg' },
];

export default function AdminProducts() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const uploadProducts = async () => {
    if (!isAdmin) {
      toast({
        title: 'Acesso negado',
        description: 'Apenas administradores podem adicionar produtos',
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);
    setProgress({ current: 0, total: productsToAdd.length });
    
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < productsToAdd.length; i++) {
      const product = productsToAdd[i];
      setProgress({ current: i + 1, total: productsToAdd.length });

      try {
        // Fetch image from root directory
        const imageResponse = await fetch(`/${product.imagePath}`);
        if (!imageResponse.ok) {
          console.error(`Imagem não encontrada: ${product.imagePath}`);
          errorCount++;
          continue;
        }

        const imageBlob = await imageResponse.blob();
        const fileExt = product.imagePath.split('.').pop();
        const fileName = `${crypto.randomUUID()}.${fileExt}`;

        // Upload image to Supabase storage
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(fileName, imageBlob, {
            contentType: imageBlob.type,
            upsert: false,
          });

        if (uploadError) {
          console.error(`Erro ao fazer upload da imagem: ${product.name}`, uploadError);
          errorCount++;
          continue;
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(fileName);

        // Prepare product data for validation
        const productData = {
          name: product.name,
          price: product.price,
          original_price: product.original_price,
          category: product.category,
          description: product.description,
          badge: product.badge,
          image_url: publicUrl,
          rating: 4.5,
          reviews: Math.floor(Math.random() * 50) + 10,
        };

        // Validate product data before insertion
        const validationResult = productSchema.safeParse(productData);
        if (!validationResult.success) {
          console.error(`Validação falhou para produto: ${product.name}`, validationResult.error.errors);
          errorCount++;
          continue;
        }

        // Insert validated product into database
        const { error: insertError } = await supabase
          .from('products')
          .insert([validationResult.data as any]);

        if (insertError) {
          console.error(`Erro ao inserir produto: ${product.name}`, insertError);
          errorCount++;
        } else {
          successCount++;
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        console.error(`Erro ao processar produto: ${product.name}`, error);
        errorCount++;
      }
    }

    setUploading(false);
    
    toast({
      title: 'Importação concluída',
      description: `${successCount} produtos adicionados com sucesso. ${errorCount} erros.`,
    });
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header onCartClick={() => navigate('/')} />
        <main className="flex-grow container mx-auto px-4 py-16">
          <Card className="p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">Acesso Negado</h1>
            <p className="text-muted-foreground">
              Apenas administradores podem acessar esta página.
            </p>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCartClick={() => navigate('/')} />
      <main className="flex-grow container mx-auto px-4 py-16">
        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-6">Importar Produtos em Lote</h1>
          
          <div className="space-y-6">
            <div>
              <p className="text-lg mb-2">
                <strong>{productsToAdd.length}</strong> produtos serão adicionados ao catálogo.
              </p>
              <p className="text-muted-foreground">
                Este processo pode levar alguns minutos. As imagens serão carregadas e os produtos
                serão inseridos no banco de dados.
              </p>
            </div>

            {uploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progresso</span>
                  <span>{progress.current} / {progress.total}</span>
                </div>
                <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-primary h-full transition-all duration-300"
                    style={{ width: `${(progress.current / progress.total) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <Button
              onClick={uploadProducts}
              disabled={uploading}
              size="lg"
              className="w-full"
            >
              {uploading ? 'Importando...' : 'Iniciar Importação'}
            </Button>

            <div className="border-t pt-6 mt-6">
              <h2 className="font-semibold mb-4">Produtos a serem adicionados:</h2>
              <div className="grid gap-2 max-h-96 overflow-y-auto">
                {productsToAdd.map((product, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center p-2 bg-muted/50 rounded text-sm"
                  >
                    <span className="font-medium">{product.name}</span>
                    <span className="text-muted-foreground">
                      R$ {product.price.toFixed(2)} - {product.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
