import React, { useState } from 'react';
import { Plus, Shield } from 'lucide-react';
import { formatUzs } from '../data/catalog';
import type { Product } from '../data/catalog';

interface ProductCardProps {
  product: Product;
  selectedModel: string;
  onQuickAdd: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  selectedModel,
  onQuickAdd,
  onInspect,
}) => {
  const [imgError, setImgError] = useState(false);

  const displayModel =
    selectedModel && product.supportedModels.includes(selectedModel)
      ? selectedModel
      : product.supportedModels[0];

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onInspect(product)}
        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        aria-label={`${product.name} haqida batafsil`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
            <Shield className="w-10 h-10 mb-2 text-slate-400" aria-hidden="true" />
            <span className="text-xs font-medium text-center">{product.name}</span>
          </div>
        )}
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
            <span className="truncate">
              {product.brand}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {product.style}
            </span>
            {product.tag && (
              <span className="text-blue-700 font-medium whitespace-nowrap shrink-0">
                {product.tag}
              </span>
            )}
          </div>

          <h3 className="text-base font-semibold text-slate-900 leading-snug mb-1.5">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-left hover:text-blue-600 transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono tabular-nums text-[15px] font-semibold text-slate-900">
              {formatUzs(product.price)}
            </p>
            <p className="text-xs text-slate-500 truncate max-w-[150px]">{displayModel}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Batafsil
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-blue-600 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Savatga</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
