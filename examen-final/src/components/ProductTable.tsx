import { useMemo } from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  createColumnHelper,
} from '@tanstack/react-table';
import type { Product } from '@/models/product.model';

interface ProductTableProps {
  data: Product[];
}

function cleanImageUrl(url: string | string[]): string {
  if (Array.isArray(url)) {
    url = url[0];
  }
  if (typeof url === 'string') {
    let cleaned = url.trim();
    if (cleaned.startsWith('["')) {
      cleaned = cleaned.replace(/^\["/, '').replace(/"\]$/, '');
    }
    if (cleaned.startsWith("['")) {
      cleaned = cleaned.replace(/^\['/, '').replace(/'\]$/, '');
    }
    if (cleaned.startsWith('[') && cleaned.endsWith(']')) {
      try {
        const parsed = JSON.parse(cleaned);
        if (Array.isArray(parsed)) {
          return parsed[0];
        }
      } catch (e) {
        // ignore
      }
      cleaned = cleaned.replace(/^\[/, '').replace(/\]$/, '');
    }
    return cleaned;
  }
  return 'https://placehold.co/40';
}

const columnHelper = createColumnHelper<Product>();

export function ProductTable({ data }: ProductTableProps) {
  const columns = useMemo(
    () => [
      columnHelper.accessor('id', {
        header: 'ID',
        cell: (info) => (
          <span className="font-mono text-xs text-muted-foreground block text-left">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('images', {
        header: 'Imagen',
        cell: (info) => {
          const imgUrl = cleanImageUrl(info.getValue());
          return (
            <div className="flex justify-center">
              <img
                src={imgUrl}
                alt="Producto"
                className="w-10 h-10 object-cover rounded-lg border border-border shadow-sm bg-muted"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/40';
                }}
              />
            </div>
          );
        },
      }),
      columnHelper.accessor('title', {
        header: 'Título',
        cell: (info) => (
          <span className="font-medium text-foreground block text-left">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('price', {
        header: 'Precio',
        cell: (info) => {
          const price = info.getValue();
          return (
            <span className="font-semibold text-foreground block text-left">
              ${price.toFixed(2)}
            </span>
          );
        },
      }),
      columnHelper.accessor('description', {
        header: 'Descripción',
        cell: (info) => {
          const desc = info.getValue();
          return (
            <span
              className="text-muted-foreground line-clamp-1 max-w-[250px] block text-left"
              title={desc}
            >
              {desc}
            </span>
          );
        },
      }),
      columnHelper.accessor('category.id', {
        header: 'Categoría ID',
        cell: (info) => (
          <span className="font-mono text-xs text-muted-foreground block text-left">
            {info.getValue() ?? '-'}
          </span>
        ),
      }),
      columnHelper.accessor('status', {
        header: 'Estado',
        cell: (info) => {
          const status = info.getValue() || 'Guardado';
          if (status === 'Pendiente') {
            return (
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  Pendiente
                </span>
              </div>
            );
          }
          return (
            <div className="flex justify-start">
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Guardado
              </span>
            </div>
          );
        },
      }),
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full overflow-x-auto bg-card border border-border rounded-xl shadow-sm">
      <table className="w-full border-collapse text-sm text-left">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr
              key={headerGroup.id}
              className="border-b border-border bg-muted/40 transition-colors"
            >
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="h-10 px-4 text-left align-middle font-semibold text-muted-foreground uppercase tracking-wider text-[11px]"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-border">
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-muted/30 transition-colors"
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="p-4 align-middle"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="h-24 text-center text-muted-foreground"
              >
                No se encontraron productos.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
