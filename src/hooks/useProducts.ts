import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { z } from 'zod';

const productSchemaBase = z.object({
  name: z.string()
    .trim()
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .regex(/^[a-zA-Z0-9\s\-áéíóúâêôãõçÁÉÍÓÚÂÊÔÃÕÇ.%°]+$/, 'Nome contém caracteres inválidos'),
  price: z.number()
    .positive('Preço deve ser positivo')
    .max(999999, 'Preço muito alto'),
  original_price: z.number()
    .positive('Preço original deve ser positivo')
    .max(999999, 'Preço original muito alto')
    .nullable(),
  category: z.string()
    .min(1, 'Categoria é obrigatória')
    .max(50, 'Categoria muito longa'),
  description: z.string()
    .max(500, 'Descrição deve ter no máximo 500 caracteres')
    .nullable(),
  badge: z.string()
    .max(30, 'Badge muito longo')
    .nullable(),
  rating: z.number()
    .min(0, 'Avaliação mínima é 0')
    .max(5, 'Avaliação máxima é 5'),
  reviews: z.number()
    .int('Número de avaliações deve ser inteiro')
    .min(0, 'Número de avaliações não pode ser negativo'),
  image_url: z.string().url('URL de imagem inválida').nullable(),
});

export const productSchema = productSchemaBase.refine(
  data => !data.original_price || data.price <= data.original_price,
  { message: 'Preço não pode ser maior que preço original', path: ['price'] }
);

const productUpdateSchema = productSchemaBase.partial().refine(
  data => !data.original_price || !data.price || data.price <= data.original_price,
  { message: 'Preço não pode ser maior que preço original', path: ['price'] }
);

export interface Product {
  id: string;
  name: string;
  price: number;
  original_price: number | null;
  rating: number;
  reviews: number;
  badge: string | null;
  category: string;
  image_url: string | null;
  description: string | null;
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { isAdmin } = useAuth();

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name');

      if (error) throw error;

      setProducts(data || []);
    } catch (error: any) {
      console.error('Error fetching products:', error);
      toast({
        title: 'Erro ao carregar produtos',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();

    // Set up realtime subscription
    const channel = supabase
      .channel('products-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products',
        },
        () => {
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const addProduct = async (product: Omit<Product, 'id'>) => {
    if (!isAdmin) {
      toast({
        title: 'Acesso negado',
        description: 'Apenas administradores podem adicionar produtos.',
        variant: 'destructive',
      });
      return { error: new Error('Unauthorized') };
    }

    // Validate product data
    const validation = productSchema.safeParse(product);
    if (!validation.success) {
      const errorMessage = validation.error.errors[0].message;
      toast({
        title: 'Dados inválidos',
        description: errorMessage,
        variant: 'destructive',
      });
      return { error: new Error(errorMessage) };
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .insert([validation.data as any])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: 'Produto adicionado',
        description: 'O produto foi adicionado com sucesso.',
      });

      return { data, error: null };
    } catch (error: any) {
      console.error('Error adding product:', error);
      toast({
        title: 'Erro ao adicionar produto',
        description: error.message,
        variant: 'destructive',
      });
      return { data: null, error };
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    if (!isAdmin) {
      toast({
        title: 'Acesso negado',
        description: 'Apenas administradores podem editar produtos.',
        variant: 'destructive',
      });
      return { error: new Error('Unauthorized') };
    }

    // Validate updates with partial schema
    const validation = productUpdateSchema.safeParse(updates);
    if (!validation.success) {
      const errorMessage = validation.error.errors[0].message;
      toast({
        title: 'Dados inválidos',
        description: errorMessage,
        variant: 'destructive',
      });
      return { error: new Error(errorMessage) };
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .update(validation.data as any)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      toast({
        title: 'Produto atualizado',
        description: 'O produto foi atualizado com sucesso.',
      });

      return { data, error: null };
    } catch (error: any) {
      console.error('Error updating product:', error);
      toast({
        title: 'Erro ao atualizar produto',
        description: error.message,
        variant: 'destructive',
      });
      return { data: null, error };
    }
  };

  const deleteProduct = async (id: string) => {
    if (!isAdmin) {
      toast({
        title: 'Acesso negado',
        description: 'Apenas administradores podem deletar produtos.',
        variant: 'destructive',
      });
      return { error: new Error('Unauthorized') };
    }

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Produto removido',
        description: 'O produto foi removido com sucesso.',
      });

      return { error: null };
    } catch (error: any) {
      console.error('Error deleting product:', error);
      toast({
        title: 'Erro ao remover produto',
        description: error.message,
        variant: 'destructive',
      });
      return { error };
    }
  };

  const uploadImage = async (file: File): Promise<{ url: string | null; error: any }> => {
    if (!isAdmin) {
      return { url: null, error: new Error('Unauthorized') };
    }

    try {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error('Tipo de arquivo não permitido. Use JPEG, PNG ou WebP.');
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024;
      if (file.size > maxSize) {
        throw new Error('Arquivo muito grande. Tamanho máximo: 5MB');
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      return { url: publicUrl, error: null };
    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast({
        title: 'Erro ao fazer upload',
        description: error.message,
        variant: 'destructive',
      });
      return { url: null, error };
    }
  };

  return {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    uploadImage,
  };
};
