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
      <h3 className="text-base font-bold text-foreground mb-4">Filtros</h3>
      <form onSubmit={handleApply} className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
        {/* Título: ocupa 2 columnas */}
        <div className="md:col-span-2 space-y-1.5">
          <label htmlFor="filter-title" className="text-[13px] font-bold text-foreground block">
            Título
          </label>
          <input
            id="filter-title"
            type="text"
            placeholder="Buscar por título..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        {/* Precio mínimo: ocupa 1 columna */}
        <div className="md:col-span-1 space-y-1.5">
          <label htmlFor="filter-price-min" className="text-[13px] font-bold text-foreground block">
            Precio mínimo
          </label>
          <input
            id="filter-price-min"
            type="number"
            placeholder="Mínimo"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        {/* Precio máximo: ocupa 1 columna */}
        <div className="md:col-span-1 space-y-1.5">
          <label htmlFor="filter-price-max" className="text-[13px] font-bold text-foreground block">
            Precio máximo
          </label>
          <input
            id="filter-price-max"
            type="number"
            placeholder="Máximo"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        {/* Botones: ocupan 2 columnas para darles más tamaño y legibilidad */}
        <div className="md:col-span-2 flex gap-2">
          <Button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold h-10 text-sm shadow transition-colors cursor-pointer"
          >
            Aplicar filtros
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleClear}
            className="flex-1 border border-border bg-white hover:bg-muted text-foreground rounded-md font-semibold h-10 text-sm shadow-sm transition-colors cursor-pointer"
          >
            Limpiar filtros
          </Button>
        </div>
      </form>
    </div>
  );
}
