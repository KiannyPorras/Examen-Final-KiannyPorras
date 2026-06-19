import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { useCreateProduct } from '@/hooks/useCreateProduct';
import { Button } from '@/components/ui/button';
import type { ProductFilter, CreateProductDto } from '@/models/product.model';
import axios from 'axios';

interface ProductFormProps {
  activeFilters: ProductFilter;
}

const CreateProductDefaultValues = {
  title: '',
  price: '',
  description: '',
  categoryId: '',
  imageUrl: '',
};

export function ProductForm({ activeFilters }: ProductFormProps) {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const mutation = useCreateProduct(activeFilters);

  const form = useForm({
    defaultValues: CreateProductDefaultValues,
    onSubmit: async ({ value }) => {
      let localError = null;
      const parsedPrice = Number(value.price);
      const parsedCategoryId = Number(value.categoryId);

      if (!value.title.trim() || !value.price || !value.description.trim() || !value.categoryId || !value.imageUrl.trim()) {
        localError = 'Por favor complete todos los campos.';
      } else if (isNaN(parsedPrice) || parsedPrice <= 0) {
        localError = 'El precio debe ser un número mayor a 0.';
      } else if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
        localError = 'El ID de categoría debe ser un número entero positivo.';
      } else {
        try {
          const parsedUrl = new URL(value.imageUrl.trim());
          if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
            throw new Error();
          }
        } catch {
          localError = 'La imagen debe ser una URL válida (ej: https://example.com/img.jpg).';
        }
      }

      if (localError) {
        setErrorMsg(localError);
        return;
      }

      setErrorMsg(null);
      const dto: CreateProductDto = {
        title: value.title.trim(),
        price: parsedPrice,
        description: value.description.trim(),
        categoryId: parsedCategoryId,
        images: [value.imageUrl.trim()],
      };

      try {
        await mutation.mutateAsync(dto);
        form.reset();
      } catch (err: any) {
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
      }
    },
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-6 text-left">
      <h3 className="text-base font-bold text-foreground mb-4">Crear nuevo producto</h3>
      
      {errorMsg && (
        <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-lg font-medium">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
      >
        {/* Fila 1 */}
        <form.Field
          name="title"
          children={(field) => (
            <div className="space-y-1.5">
              <label htmlFor={field.name} className="text-[13px] font-bold text-foreground block">
                Título
              </label>
              <input
                id={field.name}
                name={field.name}
                type="text"
                placeholder="Ingrese el título"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              />
            </div>
          )}
        />

        <form.Field
          name="price"
          children={(field) => (
            <div className="space-y-1.5">
              <label htmlFor={field.name} className="text-[13px] font-bold text-foreground block">
                Precio
              </label>
              <input
                id={field.name}
                name={field.name}
                type="number"
                placeholder="Ingrese el precio"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              />
            </div>
          )}
        />

        <form.Field
          name="description"
          children={(field) => (
            <div className="space-y-1.5">
              <label htmlFor={field.name} className="text-[13px] font-bold text-foreground block">
                Descripción
              </label>
              <input
                id={field.name}
                name={field.name}
                type="text"
                placeholder="Ingrese la descripción"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              />
            </div>
          )}
        />

        {/* Fila 2 */}
        <form.Field
          name="categoryId"
          children={(field) => (
            <div className="space-y-1.5">
              <label htmlFor={field.name} className="text-[13px] font-bold text-foreground block">
                Categoría ID
              </label>
              <input
                id={field.name}
                name={field.name}
                type="number"
                placeholder="Ingrese el ID de categoría"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              />
            </div>
          )}
        />

        <form.Field
          name="imageUrl"
          children={(field) => (
            <div className="space-y-1.5">
              <label htmlFor={field.name} className="text-[13px] font-bold text-foreground block">
                Imagen URL
              </label>
              <input
                id={field.name}
                name={field.name}
                type="text"
                placeholder="https://ejemplo.com/imagen.jpg"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full text-sm h-10 px-3 rounded-md border border-border bg-white text-foreground shadow-sm placeholder:text-muted-foreground/45 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              />
            </div>
          )}
        />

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
