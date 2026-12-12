import React, { useState, useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { DEFAULT_STORE_CONFIG } from '../data/catalog';
import type { StoreConfig } from '../data/catalog';

interface StoreConfigModalProps {
  isOpen: boolean;
  config: StoreConfig;
  onClose: () => void;
  onSave: (nextConfig: StoreConfig) => void;
}

export const StoreConfigModal: React.FC<StoreConfigModalProps> = ({
  isOpen,
  config,
  onClose,
  onSave,
}) => {
  const [draft, setDraft] = useState<StoreConfig>(config);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      storeName: draft.storeName.trim() || DEFAULT_STORE_CONFIG.storeName,
      promoText: draft.promoText.trim() || DEFAULT_STORE_CONFIG.promoText,
      address: draft.address.trim() || DEFAULT_STORE_CONFIG.address,
      hours: draft.hours.trim() || DEFAULT_STORE_CONFIG.hours,
      delivery: draft.delivery.trim() || DEFAULT_STORE_CONFIG.delivery,
      payments: draft.payments.trim() || DEFAULT_STORE_CONFIG.payments,
      contact: draft.contact.trim() || DEFAULT_STORE_CONFIG.contact,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-config-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 id="store-config-title" className="font-display text-lg font-bold text-slate-900">
              Do'kon ma'lumotlarini moslashtirish
            </h2>
            <p className="text-xs text-slate-500">
              O'zgarishlar sayt va sotuvchi-konsultant javoblarida darhol qo'llaniladi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="cfg-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Do'kon nomi
            </label>
            <input
              id="cfg-name"
              type="text"
              value={draft.storeName}
              onChange={(e) => setDraft({ ...draft, storeName: e.target.value })}
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="cfg-promo" className="block text-xs font-semibold text-slate-700 mb-1">
              Aksiya matni
            </label>
            <input
              id="cfg-promo"
              type="text"
              value={draft.promoText}
              onChange={(e) => setDraft({ ...draft, promoText: e.target.value })}
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="cfg-address" className="block text-xs font-semibold text-slate-700 mb-1">
              Manzil
            </label>
            <input
              id="cfg-address"
              type="text"
              value={draft.address}
              onChange={(e) => setDraft({ ...draft, address: e.target.value })}
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cfg-hours" className="block text-xs font-semibold text-slate-700 mb-1">
                Ish vaqti
              </label>
              <input
                id="cfg-hours"
                type="text"
                value={draft.hours}
                onChange={(e) => setDraft({ ...draft, hours: e.target.value })}
                className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="cfg-payments" className="block text-xs font-semibold text-slate-700 mb-1">
                To'lov turlari
              </label>
              <input
                id="cfg-payments"
                type="text"
                value={draft.payments}
                onChange={(e) => setDraft({ ...draft, payments: e.target.value })}
                className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cfg-delivery" className="block text-xs font-semibold text-slate-700 mb-1">
              Yetkazib berish shartlari
            </label>
            <input
              id="cfg-delivery"
              type="text"
              value={draft.delivery}
              onChange={(e) => setDraft({ ...draft, delivery: e.target.value })}
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="cfg-contact" className="block text-xs font-semibold text-slate-700 mb-1">
              Aloqa (Telefon / Telegram)
            </label>
            <input
              id="cfg-contact"
              type="text"
              value={draft.contact}
              onChange={(e) => setDraft({ ...draft, contact: e.target.value })}
              className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_STORE_CONFIG)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Asliga qaytarish</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 cursor-pointer"
              >
                Saqlash
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
