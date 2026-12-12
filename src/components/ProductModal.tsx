import React, { useState, useEffect } from 'react';
import { Check, Plus, Shield, X } from 'lucide-react';
import { CATALOG_PRODUCTS, formatUzs } from '../data/catalog';
import type { Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  defaultModel: string;
  onClose: () => void;
  onAddToCart: (product: Product, model: string, color: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  defaultModel,
  onClose,
  onAddToCart,
}) => {
  const [chosenModel, setChosenModel] = useState('');
  const [chosenColor, setChosenColor] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!product) return;
    const validDefault =
      defaultModel && product.supportedModels.includes(defaultModel)
        ? defaultModel
        : product.supportedModels[0];
    setChosenModel(validDefault);
    setChosenColor(product.colors[0] || 'Standart');
    setImgError(false);
  }, [product, defaultModel]);

  if (!product) return null;

  const crossSellItems = CATALOG_PRODUCTS.filter(
    (p) => p.category === 'accessory' && p.id !== product.id,
  ).slice(0, 2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <p className="text-xs font-medium text-slate-500">
            {product.brand} · {product.style}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              {!imgError ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-500">
                  <Shield className="w-10 h-10 mb-2" />
                  <span className="text-xs">{product.name}</span>
                </div>
              )}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-slate-900 mb-2.5">
                Sifat va himoya kafolati
              </p>
              <ul className="space-y-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <h2 id="pdp-title" className="font-display text-2xl font-bold text-slate-900 mb-2">
                  {product.name}
                </h2>
                <p className="font-mono tabular-nums text-xl font-semibold text-slate-900">
                  {formatUzs(product.price)}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.shortDesc}</p>

              <div>
                <label
                  htmlFor="pdp-model-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Telefon modelingizni tasdiqlang
                </label>
                <select
                  id="pdp-model-select"
                  value={chosenModel}
                  onChange={(e) => setChosenModel(e.target.value)}
                  className="w-full h-11 px-3 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {product.supportedModels.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">Rang / Variant</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setChosenColor(color)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        chosenColor === color
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {product.category === 'case' && crossSellItems.length > 0 && (
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    To'plam bilan birga tavsiya qilinadi
                  </p>
                  <div className="space-y-2">
                    {crossSellItems.map((acc) => (
                      <div
                        key={acc.id}
                        className="flex items-center justify-between gap-3 p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">{acc.name}</p>
                          <p className="font-mono tabular-nums text-xs text-slate-500">
                            {formatUzs(acc.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddToCart(acc, chosenModel, acc.colors[0] || 'Standart')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Qo'shish</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, chosenModel, chosenColor);
                onClose();
              }}
              className="w-full h-12 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-[0.99] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Savatga qo'shish · {formatUzs(product.price)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
