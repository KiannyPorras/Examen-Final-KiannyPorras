import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import type { ProductFilter } from '@/models/product.model'
import { useProducts } from '@/hooks/useProducts'
import { ProductFilters } from '@/components/ProductFilters'
import { ProductTable } from '@/components/ProductTable'
import { Button } from '@/components/ui/button'

import { ProductForm } from '@/components/ProductForm'

export const Route = createFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  const [filters, setFilters] = useState<ProductFilter>({})

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProducts(filters)

  const products = data ? data.pages.flat() : []

  const handleApplyFilters = (newFilters: ProductFilter) => {
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    setFilters({})
  }

  return (
    <div className="w-full py-8 px-6 space-y-8 text-left">
      {/* Title */}
      <div className="flex justify-between items-center pb-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground m-0">
          Gestión de Productos
        </h1>
      </div>

      {/* Product Form */}
      <ProductForm activeFilters={filters} />

      {/* Filters */}
      <ProductFilters
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Table Section */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-foreground text-left m-0">
          Listado de Productos
        </h2>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></span>
            <span className="text-sm text-muted-foreground font-medium">Cargando productos...</span>
          </div>
        ) : isError ? (
          <div className="p-8 text-center bg-destructive/10 text-destructive border border-destructive/20 rounded-xl">
            <p className="font-semibold">Error al cargar productos</p>
            <p className="text-xs mt-1 text-destructive/80">
              {error instanceof Error ? error.message : 'Error desconocido'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <ProductTable data={products} />

            {/* Pagination / Load More Button */}
            {hasNextPage && (
              <div className="flex justify-center pt-2">
                <Button
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  variant="outline"
                  className="px-6 h-10 border border-border bg-white hover:bg-muted text-foreground font-semibold rounded-md shadow-sm transition-colors cursor-pointer text-sm"
                >
                  {isFetchingNextPage ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                      Cargando...
                    </span>
                  ) : (
                    'Cargar más'
                  )}
                </Button>
              </div>
            )}
            
            {!hasNextPage && products.length > 0 && (
              <p className="text-center text-xs text-muted-foreground mt-4">
                No hay más productos para mostrar
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
