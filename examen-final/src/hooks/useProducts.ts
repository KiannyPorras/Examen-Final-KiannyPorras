import { useInfiniteQuery } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import type { ProductFilter } from '@/models/product.model';

const LIMIT = 10;

export const useGetProducts = (filters: ProductFilter) => {
  const query = useInfiniteQuery({
    queryKey: ['products', filters],
    queryFn: ({ pageParam = 0 }) => productService.getProducts(pageParam, LIMIT, filters),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === LIMIT ? allPages.length * LIMIT : undefined;
    },
  });

  const products = query.data ? query.data.pages.flat() : [];

  return {
    products,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
  };
};
