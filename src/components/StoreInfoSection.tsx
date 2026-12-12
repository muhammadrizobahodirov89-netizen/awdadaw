import React, { useState } from 'react';
import { Clock, CreditCard, MapPin, Plus, Shield, Truck } from 'lucide-react';
import { CATALOG_PRODUCTS, formatUzs } from '../data/catalog';
import type { Product, StoreConfig } from '../data/catalog';

interface StoreInfoSectionProps {
  storeConfig: StoreConfig;
  onQuickAdd: (product: Product) => void;
  onOpenStoreSettings: () => void;
}

export const StoreInfoSection: React.FC<StoreInfoSectionProps> = ({
  storeConfig,
  onQuickAdd,
  onOpenStoreSettings,
}) => {
  const [bundleImgError, setBundleImgError] = useState(false);

  const accessories = CATALOG_PRODUCTS.filter((p) => p.category === 'accessory');
  const bundleImage = '/src/assets/images/accessories_bundle_kit_1797090407752.jpg';

  return (
    <>
      <section id="toplamlar" className="py-12 sm:py-16 border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex">
              <div className="w-full min-h-[260px] lg:h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                {!bundleImgError ? (
                  <img
                    src={bundleImage}
                    alt="9D Antishpion himoya oynasi, kamera halqalari, MagSafe poverbank va 35W tez zaryadlovchi to'plami"
                    referrerPolicy="no-referrer"
                    onError={() => setBundleImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-500">
                    <Shield className="w-10 h-10 mb-2" aria-hidden="true" />
                    <span className="text-sm font-medium">To'liq himoya aksessuarlari</span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1.5">To'liq himoya to'plami</p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  Chexol bilan birga ekran va kamerani ham asrang
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {storeConfig.promoText}. Quyidagi zaruriy aksessuarlarni bir bosishda savatga
                  qo'shishingiz mumkin.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {accessories.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">{item.name}</p>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.shortDesc}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <span className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                        {formatUzs(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Qo'shish</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="yetkazib-berish" className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">Do'kon ma'lumotlari</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Yetkazib berish, manzil va to'lov
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenStoreSettings}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 w-fit cursor-pointer"
            >
              Do'kon ma'lumotlarini o'zgartirish
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                <Truck className="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>Tezkor yetkazib berish</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{storeConfig.delivery}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                <MapPin className="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>Manzil va ish vaqti</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{storeConfig.address}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{storeConfig.hours}</span>
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                <CreditCard className="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>To'lov va aloqa</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To'lov turlari: {storeConfig.payments}
              </p>
              <p className="text-xs font-medium text-slate-700">{storeConfig.contact}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
