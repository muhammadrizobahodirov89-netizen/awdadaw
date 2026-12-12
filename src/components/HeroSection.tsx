import React, { useState } from 'react';
import { ArrowRight, MessageSquare, Shield } from 'lucide-react';
import { HERO_IMAGE, POPULAR_PHONE_MODELS } from '../data/catalog';
import type { StoreConfig } from '../data/catalog';

interface HeroSectionProps {
  storeConfig: StoreConfig;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  onAskConsultant: (model?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  storeConfig,
  selectedModel,
  onSelectModel,
  onAskConsultant,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-slate-500 tracking-wide mb-4">
                <span>iPhone, Samsung, Xiaomi, Honor, Pixel</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Toshkentda 1–2 soatda yetkazish</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Telefoningizga mos ishonchli g'ilof va himoya
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-6">
                Kamera va ekran chetidan baland himoya borti, sarg'aymaydigan materiallar va qo'lda
                sirpanmaydigan qulay tutqich. Jonli sotuvchi-konsultantimiz modelingizga eng mos
                variantni bir daqiqada tanlab beradi.
              </p>

              <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6">
                <p className="text-xs font-medium text-blue-700 mb-1">Aksiya taklifi</p>
                <p className="text-sm font-medium text-slate-800">{storeConfig.promoText}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label htmlFor="hero-model-select" className="sr-only">
                    Telefon modelingizni tanlang
                  </label>
                  <select
                    id="hero-model-select"
                    value={selectedModel}
                    onChange={(e) => onSelectModel(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  >
                    <option value="">Telefon modelingizni tanlang...</option>
                    {POPULAR_PHONE_MODELS.map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => onAskConsultant(selectedModel || undefined)}
                  className="h-11 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Konsultantdan so'rash</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 pt-1">
                <span>100% mos keluvchi aniq o'lcham</span>
                <span aria-hidden="true">·</span>
                <span>Click, Payme, Uzum va Naqd</span>
                <span aria-hidden="true">·</span>
                <a
                  href="#katalog"
                  className="inline-flex items-center gap-1 font-medium text-slate-900 hover:text-blue-600 transition-colors"
                >
                  <span>Katalogni ko'rish</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-2xl overflow-hidden bg-slate-200 border border-slate-200">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Zamonaviy telefon g'iloflari kolleksiyasi: shaffof MagSafe, soft-touch silikon, karbon va brone chexollar"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700">
                  <Shield className="w-12 h-12 mb-3 text-slate-500" aria-hidden="true" />
                  <p className="font-display font-semibold text-lg text-center">
                    {storeConfig.storeName} Kolleksiyasi
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <p className="text-xs font-medium text-slate-200">
                  Shaffof MagSafe · Soft-touch Silikon · Aramid Karbon · Brone Armor
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
