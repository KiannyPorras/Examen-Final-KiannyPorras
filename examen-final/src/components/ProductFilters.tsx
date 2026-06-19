import React, { useState } from 'react';
import type { ProductFilter } from '@/models/product.model';
import { Button } from '@/components/ui/button';

interface ProductFiltersProps {
  onApplyFilters: (filters: ProductFilter) => void;
  onClearFilters: () => void;
}

export function ProductFilters({ onApplyFilters, onClearFilters }: ProductFiltersProps) {
  const [title, setTitle] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyFilters({
      title: title.trim() || undefined,
      price_min: priceMin ? Number(priceMin) : undefined,
      price_max: priceMax ? Number(priceMax) : undefined,
    });
  };

  const handleClear = () => {
    setTitle('');
    setPriceMin('');
    setPriceMax('');
    onClearFilters();
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-6 text-left">
      <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Filtros</h3>
      <form onSubmit={handleApply} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="space-y-1.5">
          <label htmlFor="filter-title" className="text-xs font-medium text-muted-foreground">
            Título
          </label>
          <input
            id="filter-title"
            type="text"
            placeholder="Buscar por título..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-sm h-8 px-3 rounded-lg border border-input bg-background/50 text-foreground shadow-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-price-min" className="text-xs font-medium text-muted-foreground">
            Precio mínimo
          </label>
          <input
            id="filter-price-min"
            type="number"
            placeholder="Mínimo"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="w-full text-sm h-8 px-3 rounded-lg border border-input bg-background/50 text-foreground shadow-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-price-max" className="text-xs font-medium text-muted-foreground">
            Precio máximo
          </label>
          <input
            id="filter-price-max"
            type="number"
            placeholder="Máximo"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="w-full text-sm h-8 px-3 rounded-lg border border-input bg-background/50 text-foreground shadow-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring transition-colors"
          />
        </div>

        <div className="flex gap-2">
          <Button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow transition-colors cursor-pointer"
          >
            Aplicar filtros
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleClear}
            className="flex-1 border border-input hover:bg-muted text-foreground rounded-lg font-medium shadow-sm transition-colors cursor-pointer"
          >
            Limpiar filtros
          </Button>
        </div>
      </form>
    </div>
  );
}
