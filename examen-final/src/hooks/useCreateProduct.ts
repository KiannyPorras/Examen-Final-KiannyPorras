import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import { toast } from 'sonner';
import type { CreateProductDto, Product, ProductFilter } from '@/models/product.model';

export const useCreateProduct = (filters: ProductFilter) => {
  const queryClient = useQueryClient();
  const queryKey = ['products', filters];

  const mutation = useMutation({
    mutationKey: ['create-product'],
    mutationFn: (newProduct: CreateProductDto) => productService.createProduct(newProduct),
    
    onMutate: async (newProductDto) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousProducts = queryClient.getQueryData(queryKey);

      // Create an optimistic product
      const tempId = -Date.now();
      const optimisticProduct: Product = {
        id: tempId,
        title: newProductDto.title,
        price: newProductDto.price,
        description: newProductDto.description,
        images: newProductDto.images,
        category: {
          id: newProductDto.categoryId,
          name: 'Categoría',
          image: '',
        },
        status: 'Pendiente',
      };

      // Optimistically update to the new value (prepend to the first page)
      queryClient.setQueryData(queryKey, (old: any) => {
        if (!old) {
          return {
            pages: [[optimisticProduct]],
            pageParams: [0],
          };
        }
        const newPages = [...old.pages];
        if (newPages.length === 0) {
          newPages[0] = [optimisticProduct];
        } else {
          newPages[0] = [optimisticProduct, ...newPages[0]];
        }
        return {
          ...old,
          pages: newPages,
        };
      });

      // Return context with previous value and temporary ID
      return { previousProducts, tempId };
    },

    onError: (err: any, _newProductDto, context) => {
      if (context?.previousProducts) {
        queryClient.setQueryData(queryKey, context.previousProducts);
      }
      
      let message = 'Error al crear el producto';
      if (err.response?.data) {
        const data = err.response.data as any;
        if (Array.isArray(data.message)) {
          message = data.message.join(', ');
        } else if (typeof data.message === 'string') {
          message = data.message;
        } else if (data.error) {
          message = data.error;
        }
      } else {
        message = err.message || message;
      }

      toast.error(message, {
        duration: 4000,
        position: 'top-center',
      });
    },

    onSuccess: (realProduct, _newProductDto, context) => {
      queryClient.setQueryData(queryKey, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page: Product[]) =>
            page.map((prod) =>
              prod.id === context?.tempId
                ? { ...realProduct, status: 'Guardado' }
                : prod
            )
          ),
        };
      });

      toast.success('Producto creado exitosamente', {
        duration: 3000,
        position: 'top-center',
      });
    },
  });

  return mutation;
};
