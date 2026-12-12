import React, { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CATALOG_PRODUCTS, formatUzs } from '../data/catalog';
import type { Product, StoreConfig } from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  model: string;
  color: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  storeConfig: StoreConfig;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onAddCrossSell: (product: Product) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  storeConfig,
  onUpdateQty,
  onRemoveItem,
  onAddCrossSell,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'toshkent' | 'viloyat' | 'pickup'>('toshkent');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Click' | 'Payme' | 'Uzum' | 'Naqd'>('Click');
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    total: number;
    freeGlassUnlocked: boolean;
  } | null>(null);

  if (!isOpen) return null;

  const totalCases = items
    .filter((i) => i.product.category === 'case')
    .reduce((sum, i) => sum + i.quantity, 0);

  const freeGlassUnlocked = totalCases >= 2;

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const deliveryFee = deliveryType === 'toshkent' ? 25000 : deliveryType === 'viloyat' ? 35000 : 0;
  const grandTotal = items.length > 0 ? subtotal + deliveryFee : 0;

  const cartProductIds = new Set(items.map((i) => i.product.id));
  const crossSellSuggestions = CATALOG_PRODUCTS.filter(
    (p) => p.category === 'accessory' && !cartProductIds.has(p.id),
  ).slice(0, 3);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || items.length === 0) return;

    const orderNum = `GS-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmation({
      orderNumber: orderNum,
      total: grandTotal,
      freeGlassUnlocked,
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Savat va buyurtma"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-slate-200 shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-slate-900" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">Savatingiz</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderConfirmation(null);
              onClose();
            }}
            aria-label="Savatni yopish"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {orderConfirmation ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 mb-1">
                  Buyurtma #{orderConfirmation.orderNumber} tasdiqlandi
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                  Xaridingiz uchun rahmat, {customerName}!
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Menejerimiz tez orada {customerPhone} raqamiga bog'lanib, yetkazib berishni
                  tasdiqlaydi.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">To'lov usuli</span>
                  <span className="font-medium text-slate-900">{paymentMethod}</span>
                </div>
                {orderConfirmation.freeGlassUnlocked && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Aksiya sovg'asi</span>
                    <span>9D himoya oynasi (BEPUL)</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-slate-900 pt-1">
                  <span>Jami to'lov</span>
                  <span className="font-mono tabular-nums">
                    {formatUzs(orderConfirmation.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmation(null);
                  onClose();
                }}
                className="w-full h-11 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-blue-600 transition-colors cursor-pointer"
              >
                Do'konga qaytish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" aria-hidden="true" />
              <p className="text-base font-semibold text-slate-900">Savatingiz hozircha bo'sh</p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Katalogdan telefoningizga mos g'ilof tanlang yoki maslahatchimizdan so'rang.
              </p>
            </div>
          ) : (
            <>
              <div
                className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                  freeGlassUnlocked
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-blue-50 border-blue-200 text-blue-900'
                }`}
              >
                {freeGlassUnlocked ? (
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Aksiya faollashdi: 9D himoya oynasi BEPUL!</p>
                      <p className="text-emerald-800 mt-0.5">
                        2 ta yoki undan ko'p chexol olganingiz uchun buyurtmangizga bepul ekran
                        himoya oynasi qo'shildi.
                      </p>
                    </div>
                  </div>
                ) : (
                  <p>
                    <span className="font-semibold">Aksiya: </span>
                    {storeConfig.promoText}. (Hozir savatda {totalCases} ta chexol bor)
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex gap-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-white shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 leading-snug truncate">
                          {item.product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`${item.product.name} ni o'chirish`}
                          className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.model} · {item.color}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-slate-200 bg-white rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Soni kamaytirish"
                            className="p-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 font-mono tabular-nums text-xs font-semibold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Soni oshirish"
                            className="p-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                          {formatUzs(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {crossSellSuggestions.length > 0 && (
                <div className="pt-3 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs font-semibold text-slate-900">
                    To'liq himoya uchun qo'shib oling
                  </p>
                  {crossSellSuggestions.map((acc) => (
                    <div
                      key={acc.id}
                      className="flex items-center justify-between gap-3 p-2.5 bg-white border border-slate-200 rounded-xl"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">{acc.name}</p>
                        <p className="font-mono tabular-nums text-xs text-slate-500">
                          {formatUzs(acc.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddCrossSell(acc)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Qo'shish</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <form id="checkout-form" onSubmit={handlePlaceOrder} className="pt-4 border-t border-slate-200 space-y-3.5">
                <p className="text-sm font-semibold text-slate-900">Buyurtmani rasmiylashtirish</p>

                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-slate-700 mb-1">
                    Ismingiz
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Azizbek"
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-medium text-slate-700 mb-1">
                    Telefon raqamingiz
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-delivery" className="block text-xs font-medium text-slate-700 mb-1">
                    Yetkazib berish usuli
                  </label>
                  <select
                    id="checkout-delivery"
                    value={deliveryType}
                    onChange={(e) =>
                      setDeliveryType(e.target.value as 'toshkent' | 'viloyat' | 'pickup')
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="toshkent">Toshkent (Yandex 1–2 soat) — 25 000 so'm</option>
                    <option value="viloyat">Viloyatlar (BTS/Fargo 1–2 kun) — 35 000 so'm</option>
                    <option value="pickup">Do'kondan olib ketish — Bepul</option>
                  </select>
                </div>

                {deliveryType !== 'pickup' && (
                  <div>
                    <label htmlFor="checkout-address" className="block text-xs font-medium text-slate-700 mb-1">
                      Manzil
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Tuman, ko'cha, uy raqami"
                      className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium text-slate-700 mb-1.5">To'lov turi</p>
                  <div className="grid grid-cols-4 gap-2">
                    {(['Click', 'Payme', 'Uzum', 'Naqd'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`h-9 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {items.length > 0 && !orderConfirmation && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Mahsulotlar</span>
                <span className="font-mono tabular-nums">{formatUzs(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Yetkazib berish</span>
                <span className="font-mono tabular-nums">
                  {deliveryFee === 0 ? 'Bepul' : formatUzs(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 text-base pt-1.5 border-t border-slate-200">
                <span>Jami</span>
                <span className="font-mono tabular-nums">{formatUzs(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full h-12 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-[0.99] transition-all cursor-pointer"
            >
              Buyurtmani tasdiqlash
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
