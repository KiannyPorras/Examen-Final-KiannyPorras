import { useInfiniteQuery } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import type { ProductFilter } from '@/models/product.model';

const LIMIT = 10;

export function useProducts(filters: ProductFilter) {
  return useInfiniteQuery({
    queryKey: ['products', filters],
    queryFn: ({ pageParam = 0 }) => productService.getProducts(pageParam, LIMIT, filters),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      // If the last page has fewer items than our limit, there are no more items to fetch.
      return lastPage.length === LIMIT ? allPages.length * LIMIT : undefined;
    },
  });
}
