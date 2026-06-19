import React, { useState } from 'react';
import { useCreateProduct } from '@/hooks/useCreateProduct';
import { Button } from '@/components/ui/button';
import type { ProductFilter, CreateProductDto } from '@/models/product.model';

import axios from 'axios';

interface ProductFormProps {
  activeFilters: ProductFilter;
}

export function ProductForm({ activeFilters }: ProductFormProps) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mutation = useCreateProduct(activeFilters, (err) => {
    let message = 'Ocurrió un error al crear el producto.';
    if (axios.isAxiosError(err) && err.response?.data) {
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
    setErrorMsg(message);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!title.trim() || !price || !description.trim() || !categoryId || !imageUrl.trim()) {
      setErrorMsg('Por favor complete todos los campos.');
      return;
    }

    const parsedPrice = Number(price);
    const parsedCategoryId = Number(categoryId);

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMsg('El precio debe ser un número mayor a 0.');
      return;
    }

    if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
      setErrorMsg('El ID de categoría debe ser un número entero positivo.');
      return;
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(imageUrl.trim());
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error();
      }
    } catch {
      setErrorMsg('La imagen debe ser una URL válida (ej: https://example.com/img.jpg).');
      return;
    }

    const dto: CreateProductDto = {
      title: title.trim(),
      price: parsedPrice,
      description: description.trim(),
      categoryId: parsedCategoryId,
      images: [parsedUrl.toString()],
    };

    mutation.mutate(dto, {
      onSuccess: () => {
        setTitle('');
        setPrice('');
        setDescription('');
        setCategoryId('');
        setImageUrl('');
      },
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-6 text-left">
      <h3 className="text-base font-bold text-foreground mb-4">Crear nuevo producto</h3>
      
      {errorMsg && (
        <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-lg font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        {/* Fila 1 */}
        <div className="space-y-1.5">
          <label htmlFor="form-title" className="text-[13px] font-bold text-foreground block">
            Título
          </label>
          <input
            id="form-title"
            type="text"
            placeholder="Ingrese el título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="form-price" className="text-[13px] font-bold text-foreground block">
            Precio
          </label>
          <input
            id="form-price"
            type="number"
            placeholder="Ingrese el precio"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="form-desc" className="text-[13px] font-bold text-foreground block">
            Descripción
          </label>
          <input
            id="form-desc"
            type="text"
            placeholder="Ingrese la descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        {/* Fila 2 */}
        <div className="space-y-1.5">
          <label htmlFor="form-category" className="text-[13px] font-bold text-foreground block">
            Categoría ID <span className="font-normal text-muted-foreground">(1–5)</span>
          </label>
          <input
            id="form-category"
            type="number"
            min={1}
            max={5}
            placeholder="Ej: 1"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="form-image" className="text-[13px] font-bold text-foreground block">
            Imagen URL
          </label>
          <input
            id="form-image"
            type="url"
            placeholder="https://example.com/imagen.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="w-full md:w-auto px-6 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold text-sm shadow transition-colors cursor-pointer"
          >
            {mutation.isPending ? 'Creando...' : 'Crear producto'}
          </Button>
        </div>
      </form>
    </div>
  );
}
