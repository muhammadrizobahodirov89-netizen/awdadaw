import React, { useState, useRef, useEffect } from 'react';
import {
  AlertCircle,
  MessageSquare,
  Plus,
  RotateCcw,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { CATALOG_PRODUCTS, formatUzs } from '../data/catalog';
import type { Product, StoreConfig } from '../data/catalog';

export interface ConsultantMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedProductIds?: string[];
  suggestedReplies?: string[];
}

interface ConsultantPanelProps {
  storeConfig: StoreConfig;
  selectedModel: string;
  onDetectedModel: (model: string) => void;
  cartProductIds: string[];
  onQuickAdd: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
  onOpenStoreSettings: () => void;
  externalPromptSignal: { text: string; nonce: number } | null;
}

function buildInitialGreeting(storeName: string, promoText: string): ConsultantMessage {
  return {
    id: 'greeting-1',
    role: 'model',
    text: `Assalomu alaykum! "${storeName}" do'koniga xush kelibsiz.\n\n• Telefoningizga ham chiroyli, ham kamerayu ekranini ishonchli asraydigan g'ilof tanlashda yordam beraman.\n• Aksiya: ${promoText}\n\nAyting-chi, telefoningizning aniq modeli qanday va sizga qaysi uslub ko'proq yoqadi: shaffof, yumshoq silikon, brone yoki MagSafe'li?`,
    suggestedReplies: [
      'iPhone 15 Pro uchun MagSafe kerak',
      'Samsung S24 Ultra uchun brone g‘ilof',
      'Xiaomi 14 uchun shaffof chexol',
      "Qaysi to'plam olsam bo'ladi?",
    ],
  };
}

export const ConsultantPanel: React.FC<ConsultantPanelProps> = ({
  storeConfig,
  selectedModel,
  onDetectedModel,
  cartProductIds,
  onQuickAdd,
  onInspectProduct,
  onOpenStoreSettings,
  externalPromptSignal,
}) => {
  const [messages, setMessages] = useState<ConsultantMessage[]>(() => [
    buildInitialGreeting(storeConfig.storeName, storeConfig.promoText),
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastProcessedNonceRef = useRef<number>(0);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ConsultantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/consultant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          storeConfig,
          selectedModel,
          cartProductIds,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "So'rovni bajarishda xatolik yuz berdi.");
      }

      if (data.detectedModel && typeof data.detectedModel === 'string') {
        onDetectedModel(data.detectedModel);
      }

      const modelMsg: ConsultantMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
        recommendedProductIds: Array.isArray(data.recommendedProductIds)
          ? data.recommendedProductIds
          : [],
        suggestedReplies: Array.isArray(data.suggestedReplies) ? data.suggestedReplies : [],
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Tarmoq xatoligi yuz berdi.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (externalPromptSignal && externalPromptSignal.nonce !== lastProcessedNonceRef.current) {
      lastProcessedNonceRef.current = externalPromptSignal.nonce;
      void sendMessage(externalPromptSignal.text);
    }
  });

  const handleReset = () => {
    setMessages([buildInitialGreeting(storeConfig.storeName, storeConfig.promoText)]);
    setErrorMsg(null);
    setInput('');
  };

  const latestSuggestions =
    messages.length > 0 ? messages[messages.length - 1].suggestedReplies || [] : [];

  return (
    <section id="maslahatchi" className="py-12 sm:py-16 border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="text-xs font-medium text-blue-700 mb-2">Jonli sotuvchi-konsultant</p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                Modelingizni ayting, eng mos g'ilofni topamiz
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Konsultantimiz birinchi navbatda telefoningizning aniq modelini aniqlaydi,
                uslubingizga mos 2–3 variantni ko'rsatadi va ekran hamda kamera himoyasi uchun
                to'plam tavsiya qiladi.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="text-xs font-semibold text-slate-900">Nimalarni so'rashingiz mumkin</p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li>1. Aniq modelga mos g'ilof mavjudligini tekshirish</li>
                <li>2. Shaffof, soft-touch, brone yoki MagSafe taqqoslash</li>
                <li>3. Antishpion steklo va kamera halqalari to'plami</li>
                <li>4. Toshkent va viloyatlarga yetkazib berish narxi</li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenStoreSettings}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Do'kon ma'lumotlarini tahrirlash</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/70">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {storeConfig.storeName} · Maslahatchi
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {selectedModel
                      ? `Tanlangan model: ${selectedModel}`
                      : "Telefon modelingizni yozing (masalan: iPhone 15 Pro)"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Yangi suhbat</span>
              </button>
            </div>

            <div
              ref={scrollContainerRef}
              className="p-5 space-y-4 h-[420px] overflow-y-auto bg-[#F8F9FA]/60"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const recommendedProducts = (msg.recommendedProductIds || [])
                  .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
                  .filter((p): p is Product => Boolean(p));

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-2.5`}
                  >
                    <div
                      className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-slate-900 text-white rounded-br-sm'
                          : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {!isUser && recommendedProducts.length > 0 && (
                      <div className="w-full max-w-[92%] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {recommendedProducts.map((prod) => (
                          <div
                            key={prod.id}
                            className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-3"
                          >
                            <button
                              type="button"
                              onClick={() => onInspectProduct(prod)}
                              className="flex items-center gap-3 min-w-0 text-left cursor-pointer group"
                            >
                              <img
                                src={prod.image}
                                alt={prod.name}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-900 truncate group-hover:text-blue-600">
                                  {prod.name}
                                </p>
                                <p className="font-mono tabular-nums text-xs text-slate-600">
                                  {formatUzs(prod.price)}
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => onQuickAdd(prod)}
                              aria-label={`${prod.name} savatga qo'shish`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Savatga</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 text-xs font-medium text-slate-500">
                    Konsultant javob tayyorlamoqda...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="font-medium">{errorMsg}</p>
                  </div>
                </div>
              )}
            </div>

            {latestSuggestions.length > 0 && !isLoading && (
              <div className="px-5 py-2.5 bg-white border-t border-slate-100 flex flex-wrap gap-2">
                {latestSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="p-4 bg-white border-t border-slate-200 flex items-center gap-3"
            >
              <label htmlFor="consultant-input" className="sr-only">
                Konsultantga xabar yozing
              </label>
              <input
                id="consultant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Masalan: iPhone 15 Pro uchun MagSafe chexol kerak..."
                disabled={isLoading}
                className="flex-1 h-11 px-4 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="h-11 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-blue-600 disabled:opacity-40 disabled:hover:bg-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Yuborish</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
