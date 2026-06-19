import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import type { CreateProductDto, Product, ProductFilter } from '@/models/product.model';

export function useCreateProduct(filters: ProductFilter, onErrorCallback?: (err: Error) => void) {
  const queryClient = useQueryClient();
  const queryKey = ['products', filters];

  return useMutation({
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
      if (onErrorCallback) {
        onErrorCallback(err);
      }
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
    },
  });
}
