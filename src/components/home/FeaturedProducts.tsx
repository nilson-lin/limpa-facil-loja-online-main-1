import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, Pencil, ImageIcon, Trash2, Plus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { StructuredData } from '@/components/seo/StructuredData';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { useProducts } from '@/hooks/useProducts';

export const FeaturedProducts = () => {
  const { addItem } = useCart();
  const { isAdmin } = useAuth();
  const { products, loading, addProduct, updateProduct, deleteProduct, uploadImage } = useProducts();
  
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  const [draftName, setDraftName] = useState('');
  const [draftPrice, setDraftPrice] = useState('');
  const [draftCategory, setDraftCategory] = useState('');
  const [draftBadge, setDraftBadge] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftImage, setDraftImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isImageProcessing, setIsImageProcessing] = useState(false);
  
  const generateAltText = (product: any) => {
    return `${product.name} - Produto de limpeza da categoria ${product.category} por R$ ${product.price.toFixed(2)}`;
  };

  const openEdit = (product: any) => {
    setEditingId(product.id);
    setDraftName(product.name);
    setDraftPrice(product.price.toString());
    setDraftCategory(product.category);
    setDraftBadge(product.badge || '');
    setDraftDescription(product.description || '');
    setDraftImage(null);
    setImagePreview(product.image_url);
    setIsEditOpen(true);
  };

  const openAdd = () => {
    setDraftName('');
    setDraftPrice('');
    setDraftCategory('');
    setDraftBadge('');
    setDraftDescription('');
    setDraftImage(null);
    setImagePreview(null);
    setIsAddOpen(true);
  };

  const saveEdit = async () => {
    const price = parseFloat(draftPrice.replace(',', '.'));
    
    if (!draftName.trim() || isNaN(price)) {
      return;
    }
    if (editingId === null) return;

    setIsImageProcessing(true);

    try {
      let finalImageUrl = imagePreview;
      
      if (draftImage) {
        const { url, error } = await uploadImage(draftImage);
        if (error) {
          setIsImageProcessing(false);
          return;
        }
        finalImageUrl = url;
      }

      await updateProduct(editingId, {
        name: draftName.trim(),
        price,
        category: draftCategory.trim(),
        badge: draftBadge.trim() || null,
        description: draftDescription.trim() || null,
        image_url: finalImageUrl,
      });
      
      setIsEditOpen(false);
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setIsImageProcessing(false);
    }
  };

  const saveAdd = async () => {
    const price = parseFloat(draftPrice.replace(',', '.'));
    
    if (!draftName.trim() || isNaN(price) || !draftCategory.trim()) {
      return;
    }

    setIsImageProcessing(true);

    try {
      let finalImageUrl = imagePreview;
      
      if (draftImage) {
        const { url, error } = await uploadImage(draftImage);
        if (error) {
          setIsImageProcessing(false);
          return;
        }
        finalImageUrl = url;
      }

      await addProduct({
        name: draftName.trim(),
        price,
        original_price: null,
        rating: 4.5,
        reviews: 0,
        category: draftCategory.trim(),
        badge: draftBadge.trim() || null,
        description: draftDescription.trim() || null,
        image_url: finalImageUrl,
      });
      
      setIsAddOpen(false);
    } catch (error) {
      console.error('Error adding product:', error);
    } finally {
      setIsImageProcessing(false);
    }
  };

  const confirmDelete = async () => {
    if (deleteId === null) return;
    await deleteProduct(deleteId);
    setDeleteId(null);
  };

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image_url || '/placeholder.svg',
      quantity: 1
    });
  };

  if (loading) {
    return (
      <section className="py-16" id="produtos">
        <div className="container mx-auto px-4">
          <div className="text-center">Carregando produtos...</div>
        </div>
      </section>
    );
  }

  return (
    <>
      <StructuredData type="product" products={products} />
      <section className="py-16" id="produtos" role="region" aria-labelledby="produtos-heading">
        <div className="container mx-auto px-4">
          <header className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <h2 id="produtos-heading" className="text-3xl lg:text-4xl font-bold text-foreground">
                Nossos Produtos
              </h2>
              {isAdmin && (
                <Button
                  onClick={openAdd}
                  size="icon"
                  className="rounded-full"
                  aria-label="Adicionar novo produto"
                >
                  <Plus className="h-5 w-5" />
                </Button>
              )}
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Linha completa de produtos de limpeza com qualidade garantida e preços especiais
            </p>
          </header>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {products.slice().sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(product => (
              <li key={product.id}>
                <article>
                  <Card className="hover:shadow-xl transition-all duration-300 group h-full">
                    <CardContent className="p-0 h-full flex flex-col">
                      <div className="relative overflow-hidden bg-gradient-to-br from-secondary/30 to-secondary/20">
                        <figure className="w-full h-48 flex items-center justify-center p-4">
                          {product.image_url ? (
                            <img 
                              src={product.image_url} 
                              alt={generateAltText(product)} 
                              className="max-w-full max-h-full object-contain rounded-lg" 
                            />
                          ) : (
                            <div className="w-32 h-32 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center shadow-md">
                              <ImageIcon className="w-12 h-12 text-primary" />
                            </div>
                          )}
                        </figure>
                        {product.badge && (
                          <Badge className="absolute top-3 left-3 bg-destructive hover:bg-destructive/90 text-destructive-foreground">
                            {product.badge}
                          </Badge>
                        )}
                        <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                          {product.category}
                        </Badge>
                        
                        {isAdmin && (
                          <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              size="icon"
                              variant="secondary"
                              onClick={() => openEdit(product)}
                              aria-label="Editar produto"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="destructive"
                              onClick={() => setDeleteId(product.id)}
                              aria-label="Excluir produto"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      <div className="p-4 flex-grow flex flex-col">
                        <div className="flex items-center mb-2">
                          <div className="flex items-center text-amber-400">
                            <Star className="h-4 w-4 fill-current" />
                            <span className="text-sm text-muted-foreground ml-1">
                              {product.rating} ({product.reviews})
                            </span>
                          </div>
                        </div>
                        
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 text-base flex-grow">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-primary">
                              R$ {product.price.toFixed(2)}
                            </span>
                            {product.original_price && (
                              <span className="text-sm text-muted-foreground line-through">
                                R$ {product.original_price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full bg-primary hover:bg-primary/90" 
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Adicionar ao Carrinho
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Edit Product Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Produto</DialogTitle>
            <DialogDescription>Altere as informações do produto abaixo.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-name">Nome do Produto</Label>
              <Input 
                id="edit-name" 
                value={draftName} 
                onChange={e => setDraftName(e.target.value)} 
                placeholder="Nome do produto" 
              />
            </div>
            <div>
              <Label htmlFor="edit-price">Preço (R$)</Label>
              <Input 
                id="edit-price" 
                type="number" 
                step="0.01" 
                value={draftPrice} 
                onChange={e => setDraftPrice(e.target.value)} 
                placeholder="0.00" 
              />
            </div>
            <div>
              <Label htmlFor="edit-category">Categoria</Label>
              <Input 
                id="edit-category" 
                value={draftCategory} 
                onChange={e => setDraftCategory(e.target.value)} 
                placeholder="Ex: Álcool, Desinfetante, etc." 
              />
            </div>
            <div>
              <Label htmlFor="edit-badge">Selo (Opcional)</Label>
              <Input 
                id="edit-badge" 
                value={draftBadge} 
                onChange={e => setDraftBadge(e.target.value)} 
                placeholder="Ex: Oferta, Mais Vendido, etc." 
              />
            </div>
            <div>
              <Label htmlFor="edit-description">Descrição</Label>
              <Textarea 
                id="edit-description" 
                value={draftDescription} 
                onChange={e => setDraftDescription(e.target.value)} 
                placeholder="Descrição do produto" 
                rows={3} 
              />
            </div>
            <div>
              <Label htmlFor="edit-image">Imagem do Produto</Label>
              <div className="space-y-2">
                <Input 
                  id="edit-image" 
                  type="file" 
                  accept="image/*" 
                  disabled={isImageProcessing}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setDraftImage(file);
                      const reader = new FileReader();
                      reader.onload = e => setImagePreview(e.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }} 
                />
                {imagePreview && (
                  <div className="mt-2">
                    <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded border" />
                  </div>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsEditOpen(false)}
              disabled={isImageProcessing}
            >
              Cancelar
            </Button>
            <Button 
              onClick={saveEdit}
              disabled={isImageProcessing}
            >
              {isImageProcessing ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Adicionar Produto</DialogTitle>
            <DialogDescription>Preencha as informações do novo produto.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="add-name">Nome do Produto</Label>
              <Input 
                id="add-name" 
                value={draftName} 
                onChange={e => setDraftName(e.target.value)} 
                placeholder="Nome do produto" 
              />
            </div>
            <div>
              <Label htmlFor="add-price">Preço (R$)</Label>
              <Input 
                id="add-price" 
                type="number" 
                step="0.01" 
                value={draftPrice} 
                onChange={e => setDraftPrice(e.target.value)} 
                placeholder="0.00" 
              />
            </div>
            <div>
              <Label htmlFor="add-category">Categoria</Label>
              <Input 
                id="add-category" 
                value={draftCategory} 
                onChange={e => setDraftCategory(e.target.value)} 
                placeholder="Ex: Álcool, Desinfetante, etc." 
              />
            </div>
            <div>
              <Label htmlFor="add-badge">Selo (Opcional)</Label>
              <Input 
                id="add-badge" 
                value={draftBadge} 
                onChange={e => setDraftBadge(e.target.value)} 
                placeholder="Ex: Oferta, Mais Vendido, etc." 
              />
            </div>
            <div>
              <Label htmlFor="add-description">Descrição</Label>
              <Textarea 
                id="add-description" 
                value={draftDescription} 
                onChange={e => setDraftDescription(e.target.value)} 
                placeholder="Descrição do produto" 
                rows={3} 
              />
            </div>
            <div>
              <Label htmlFor="add-image">Imagem do Produto</Label>
              <div className="space-y-2">
                <Input 
                  id="add-image" 
                  type="file" 
                  accept="image/*"
                  disabled={isImageProcessing}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setDraftImage(file);
                      const reader = new FileReader();
                      reader.onload = e => setImagePreview(e.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }} 
                />
                {imagePreview && (
                  <div className="mt-2">
                    <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded border" />
                  </div>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddOpen(false)}
              disabled={isImageProcessing}
            >
              Cancelar
            </Button>
            <Button 
              onClick={saveAdd}
              disabled={isImageProcessing}
            >
              {isImageProcessing ? 'Adicionando...' : 'Adicionar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
