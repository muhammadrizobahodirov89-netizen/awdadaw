import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { DEFAULT_STORE_CONFIG } from './data/catalog';
import type { Product, StoreConfig } from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConsultantPanel } from './components/ConsultantPanel';
import { CatalogSection } from './components/CatalogSection';
import { StoreInfoSection } from './components/StoreInfoSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import type { CartItem } from './components/CartDrawer';
import { StoreConfigModal } from './components/StoreConfigModal';

const STORE_CONFIG_KEY = 'gilof_studio_store_config_v1';
const CART_STORAGE_KEY = 'gilof_studio_cart_v1';

export default function App() {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => {
    try {
      const saved = localStorage.getItem(STORE_CONFIG_KEY);
      if (saved) {
        return { ...DEFAULT_STORE_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STORE_CONFIG;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [selectedModel, setSelectedModel] = useState<string>('');
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);
  const [consultantPromptSignal, setConsultantPromptSignal] = useState<{
    text: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_CONFIG_KEY, JSON.stringify(storeConfig));
    } catch {
      // ignore storage errors
    }
    document.title = `${storeConfig.storeName} — Telefon g'iloflari va mobil aksessuarlar do'koni`;
  }, [storeConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastText) return;
    const timer = window.setTimeout(() => setToastText(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastText]);

  const addToCart = (product: Product, explicitModel?: string, explicitColor?: string) => {
    const chosenModel =
      explicitModel ||
      (selectedModel && product.supportedModels.includes(selectedModel)
        ? selectedModel
        : product.supportedModels[0]);
    const chosenColor = explicitColor || product.colors[0] || 'Standart';
    const key = `${product.id}__${chosenModel}__${chosenColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          model: chosenModel,
          color: chosenColor,
          quantity: 1,
        },
      ];
    });

    setToastText(`${product.name} (${chosenModel}) savatga qo'shildi`);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleAskConsultant = (model?: string) => {
    const el = document.getElementById('maslahatchi');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (model) {
      setConsultantPromptSignal({
        text: `Menda ${model} telefoni bor. Qanday chiroyli va himoyali chexol tavsiya qilasiz?`,
        nonce: Date.now(),
      });
    } else {
      const inputEl = document.getElementById('consultant-input') as HTMLInputElement | null;
      window.setTimeout(() => inputEl?.focus(), 350);
    }
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <Navbar
        storeName={storeConfig.storeName}
        cartCount={totalCartItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          storeConfig={storeConfig}
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          onAskConsultant={handleAskConsultant}
        />

        <ConsultantPanel
          storeConfig={storeConfig}
          selectedModel={selectedModel}
          onDetectedModel={(model) => setSelectedModel(model)}
          cartProductIds={cart.map((c) => c.product.id)}
          onQuickAdd={(product) => addToCart(product)}
          onInspectProduct={(product) => setInspectedProduct(product)}
          onOpenStoreSettings={() => setIsSettingsOpen(true)}
          externalPromptSignal={consultantPromptSignal}
        />

        <CatalogSection
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          onQuickAdd={(product) => addToCart(product)}
          onInspectProduct={(product) => setInspectedProduct(product)}
        />

        <StoreInfoSection
          storeConfig={storeConfig}
          onQuickAdd={(product) => addToCart(product)}
          onOpenStoreSettings={() => setIsSettingsOpen(true)}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {storeConfig.storeName}. Telefon g'iloflari va mobil
            aksessuarlar do'koni.
          </p>
          <div className="flex items-center gap-5">
            <a href="#maslahatchi" className="hover:text-slate-900 transition-colors">
              Maslahatchi
            </a>
            <a href="#katalog" className="hover:text-slate-900 transition-colors">
              Katalog
            </a>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Do'kon sozlamalari
            </button>
          </div>
        </div>
      </footer>

      <ProductModal
        product={inspectedProduct}
        defaultModel={selectedModel}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={(product, model, color) => addToCart(product, model, color)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        storeConfig={storeConfig}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onAddCrossSell={(product) => addToCart(product)}
        onClearCart={() => setCart([])}
      />

      <StoreConfigModal
        isOpen={isSettingsOpen}
        config={storeConfig}
        onClose={() => setIsSettingsOpen(false)}
        onSave={(next) => setStoreConfig(next)}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 bg-slate-900 text-white text-xs font-medium rounded-xl shadow-lg border border-slate-800"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastText}</span>
          <button
            type="button"
            onClick={() => {
              setToastText(null);
              setIsCartOpen(true);
            }}
            className="ml-2 text-blue-300 hover:text-blue-200 underline underline-offset-2 cursor-pointer"
          >
            Savatni ochish
          </button>
        </div>
      )}
    </div>
  );
}
