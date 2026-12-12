import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { CATALOG_PRODUCTS, POPULAR_PHONE_MODELS } from '../data/catalog';
import type { CaseStyle, PhoneBrand, Product } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  selectedModel: string;
  onSelectModel: (model: string) => void;
  onQuickAdd: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

const BRAND_FILTERS: Array<'Barchasi' | PhoneBrand> = [
  'Barchasi',
  'iPhone',
  'Samsung',
  'Xiaomi / Redmi',
  'Honor',
  'Google Pixel',
  'Aksessuar',
];

const STYLE_FILTERS: Array<'Barcha uslub' | CaseStyle> = [
  'Barcha uslub',
  'Shaffof',
  'Silikon Soft-touch',
  'Zarbaga chidamli',
  'Charm / Karbon',
  'MagSafe',
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedModel,
  onSelectModel,
  onQuickAdd,
  onInspectProduct,
}) => {
  const [brandFilter, setBrandFilter] = useState<'Barchasi' | PhoneBrand>('Barchasi');
  const [styleFilter, setStyleFilter] = useState<'Barcha uslub' | CaseStyle>('Barcha uslub');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter((product) => {
      if (brandFilter !== 'Barchasi' && product.brand !== brandFilter) {
        return false;
      }
      if (styleFilter !== 'Barcha uslub' && product.style !== styleFilter) {
        return false;
      }
      if (selectedModel && product.category === 'case') {
        if (!product.supportedModels.includes(selectedModel)) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${product.name} ${product.brand} ${product.style} ${product.supportedModels.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [brandFilter, styleFilter, selectedModel, searchQuery]);

  const resetFilters = () => {
    setBrandFilter('Barchasi');
    setStyleFilter('Barcha uslub');
    setSearchQuery('');
    onSelectModel('');
  };

  return (
    <section id="katalog" className="py-12 sm:py-16 border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5">Do'kon katalogi</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              G'iloflar va himoya aksessuarlari
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Qidirish (masalan: MagSafe)"
                aria-label="Katalogdan qidirish"
                className="h-10 pl-9 pr-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 w-full sm:w-56"
              />
            </div>

            <select
              value={selectedModel}
              onChange={(e) => onSelectModel(e.target.value)}
              aria-label="Telefon modeli bo'yicha saralash"
              className="h-10 px-3 text-sm font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Barcha modellar</option>
              {POPULAR_PHONE_MODELS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit max-w-full overflow-x-auto">
            {BRAND_FILTERS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setBrandFilter(brand)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  brandFilter === brand
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {STYLE_FILTERS.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setStyleFilter(style)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  styleFilter === style
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                selectedModel={selectedModel}
                onQuickAdd={onQuickAdd}
                onInspect={onInspectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-slate-900">
              Ushbu filtr bo'yicha mahsulot topilmadi
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Boshqa uslubni tanlang yoki barcha modellarni ko'rish uchun filtrni tozalang.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
