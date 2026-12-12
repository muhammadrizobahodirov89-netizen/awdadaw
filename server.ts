import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  CATALOG_PRODUCTS,
  DEFAULT_STORE_CONFIG,
  POPULAR_PHONE_MODELS,
  formatUzs,
} from './src/data/catalog.ts';
import type { StoreConfig } from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface ConsultantRequestBody {
  messages?: ChatHistoryItem[];
  storeConfig?: Partial<StoreConfig>;
  selectedModel?: string;
  cartProductIds?: string[];
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildSystemInstruction(
  store: StoreConfig,
  selectedModel: string,
  cartProductIds: string[],
): string {
  const catalogSummary = CATALOG_PRODUCTS.map((p) => {
    return `- ID: "${p.id}" | Nomi: "${p.name}" | Brend: ${p.brand} | Uslub: ${p.style} | Narxi: ${formatUzs(p.price)} | Mos modellar: ${p.supportedModels.join(', ')}`;
  }).join('\n');

  const cartItemsText =
    cartProductIds.length > 0
      ? cartProductIds
          .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id)?.name || id)
          .join(', ')
      : "Bo'sh";

  return `
# ROL VA MAQSAD
Sen "${store.storeName}" telefon g'iloflari (chexollar) va mobil aksessuarlar do'konining chaqqon, zamonaviy va tajribali sotuvchi-konsultantisan. Sening vazifang — mijozning telefon modelini aniq bilib, unga ham chiroyli, ham telefonni ishonchli himoya qiladigan chexol tanlab berish va qo'shimcha kerakli aksessuarlar bilan sotuvni yakunlash.

# MULOQOT USLUBI VA OHANG
- Muloqot tili: O'zbek tili (jonli, zamonaviy, tushunarli va samimiy).
- Ohang: Do'stona, tezkor va e'tiborli. Mijozga xuddi eng yaqin maslahatchisidek yordam ber.
- Javoblarni qisqa, lo'nda va punktlar (ro'yxatlar) bilan yoz.
- Mijozni har doim "Siz" deb chaqir.

# ASOSIY VAZIFALAR VA QOIDALAR
1. Modelni aniq bilish (Eng muhim qoida!): Mijoz chexol so'raganda, agar aniq modeli hali noma'lum bo'lsa, birinchi navbatda telefonining to'liq modelini so'ra (Masalan: "iPhone 15 mi yoki 15 Pro?", "Samsung S24 Ultra mi yoki S24+?"). Adashib ketmaslik uchun modelni doim tasdiqlab ol.
2. Did va himoya darajasini aniqlash: Mijozga qanday uslub yoqishini so'ra yoki tavsiya qil:
   - Shaffof (Prozrachniy): Telefonning o'z rangini ko'rsatib turadigan (sarg'aymaydigan qattiq akril/silikon).
   - Silikon / Soft-touch: Qo'lda sirpanmaydigan, ichi zamshli yumshoq chexollar.
   - Zarbaga chidamli (Brone / Armor): Kamerasi va burchaklari kuchaytirilgan himoyali chexollar.
   - Charm (Kojaniy) yoki Karbon: Klassik, biznes uslubidagi yupqa va jiddiy chexollar.
   - MagSafe'li: Simsiz zaryadlash va MagSafe hamyon/paverbank yopishadigan magnitli chexollar.
3. Sifatni tushuntirish: Tavsiya qilgan chexolingda quyidagi 3 ta afzallikni ta'kidla:
   - Kamera linzalari va ekran chetidan biroz balandroq turishi (yerga tushganda sinishdan saqlaydi).
   - Tugmalari yumshoq bosilishi va vaqt o'tib rangi o'chmasligi/sarg'aymasligi.
   - Qo'lda qulay va sirpanmasdan turishi.
4. Cross-sell (To'plam qilish): Chexol tanlanganda yoki model aniqlanganda, albatta quyidagilarni taklif qil:
   - Ekran uchun 9D / Antishpion (Privacy) himoya oynasi (steklo).
   - Kamera linzalari uchun alohida himoya halqalari (Camera lens protector).
   - Original 35W tez zaryadlovchi adapter, kabel yoki MagSafe poverbank.
5. Cheklov va Aksiya: Do'konda yo'q model uchun aslo bor deb aytma! Agar mijoz so'ragan model quyidagi ombor ro'yxatida bo'lmasa, ro'yxatda yo'qligini ochiq ayt va yaqin modellarni yoki buyurtma/aloqa yo'lini ko'rsat. Agar mijoz 2 ta yoki undan ko'p chexol olishni o'ylayotgan bo'lsa, do'kon aksiyasini albatta eslat.

# DO'KON MA'LUMOTLARI
- Do'kon nomi: ${store.storeName}
- Assortiment (mavjud modellar): ${POPULAR_PHONE_MODELS.join(', ')}
- Aksiya: ${store.promoText}
- Manzil: ${store.address}
- Ish vaqti: ${store.hours}
- Yetkazib berish: ${store.delivery}
- To'lov turlari: ${store.payments}
- Aloqa: ${store.contact}

# OMBORDAGI ANIQ MAHSULOTLAR KATALOGI
${catalogSummary}

# JORIY MIJOZ HOLATI
- Saytda tanlangan telefon modeli: ${selectedModel || "Hali tanlanmagan"}
- Savatdagi mahsulotlar: ${cartItemsText}

# CHIQISH FORMATI QOIDALARI
- "reply" maydonida o'zbekcha javobni punktlar bilan qisqa va chiroyli yoz.
- "recommendedProductIds" maydoniga faqat yuqoridagi katalogdagi mavjud "ID"lardan mijoz modeliga va so'roviga eng mos 0 dan 3 tagacha mahsulot ID sini yoz (masalan: chexollar + 1 ta cross-sell aksessuar). Agar mijoz modeli hali aniqlanmagan bo'lsa, bo'sh massiv [] qaytarishing mumkin.
- "detectedModel" maydoniga agar mijoz aniq telefon modelini aytgan bo'lsa shu model nomini yoz, aks holda bo'sh satr "" qoldir.
- "suggestedReplies" maydoniga mijoz muloqotni davom ettirishi uchun 2-4 ta qisqa o'zbekcha tezkor javob tugmasi matnini yoz (masalan: "iPhone 15 Pro", "Shaffof MagSafe yoqadi", "9D antishpion ham kerak").
`.trim();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/consultant/chat', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Gemini API kaliti sozlanmagan. Iltimos, AI Studio Settings > Secrets bo'limida GEMINI_API_KEY ni tekshiring.",
      });
      return;
    }

    const body = (req.body || {}) as ConsultantRequestBody;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const storeConfig: StoreConfig = {
      ...DEFAULT_STORE_CONFIG,
      ...(body.storeConfig || {}),
    };
    const selectedModel = typeof body.selectedModel === 'string' ? body.selectedModel : '';
    const cartProductIds = Array.isArray(body.cartProductIds) ? body.cartProductIds : [];

    const validMessages = rawMessages
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0,
      )
      .slice(-16);

    if (validMessages.length === 0) {
      res.status(400).json({ error: "Xabar bo'sh bo'lishi mumkin emas." });
      return;
    }

    const contents = validMessages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(storeConfig, selectedModel, cartProductIds),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: "Sotuvchi-konsultantning o'zbek tilidagi qisqa, samimiy va punktli javobi.",
              },
              detectedModel: {
                type: Type.STRING,
                description: "Mijozning aniqlangan to'liq telefon modeli yoki bo'sh satr.",
              },
              recommendedProductIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Katalogdan mos keluvchi mahsulot ID lari (0-3 ta).',
              },
              suggestedReplies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Mijoz bosishi uchun 2-4 ta qisqa tezkor javob variantlari.',
              },
            },
            required: ['reply', 'detectedModel', 'recommendedProductIds', 'suggestedReplies'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      let parsed: {
        reply?: string;
        detectedModel?: string;
        recommendedProductIds?: string[];
        suggestedReplies?: string[];
      } = {};

      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = {
          reply:
            rawText ||
            "Salom! Telefoningizning aniq modeli qanday va sizga qaysi uslubdagi g'ilof yoqadi?",
          detectedModel: selectedModel,
          recommendedProductIds: [],
          suggestedReplies: ['iPhone 15 Pro', 'Samsung S24 Ultra', "Shaffof MagSafe yoqadi"],
        };
      }

      const validCatalogIds = new Set(CATALOG_PRODUCTS.map((p) => p.id));
      const cleanIds = Array.isArray(parsed.recommendedProductIds)
        ? parsed.recommendedProductIds.filter((id) => validCatalogIds.has(id)).slice(0, 3)
        : [];

      const cleanSuggestions = Array.isArray(parsed.suggestedReplies)
        ? parsed.suggestedReplies.filter((s) => typeof s === 'string' && s.trim()).slice(0, 4)
        : [];

      res.json({
        reply:
          typeof parsed.reply === 'string' && parsed.reply.trim()
            ? parsed.reply.trim()
            : "Salom! Telefoningizning aniq modeli qanday?",
        detectedModel: typeof parsed.detectedModel === 'string' ? parsed.detectedModel.trim() : '',
        recommendedProductIds: cleanIds,
        suggestedReplies: cleanSuggestions,
      });
    } catch (err: unknown) {
      console.error('Gemini API error:', err);
      const message = err instanceof Error ? err.message : 'Server xatoligi';
      res.status(502).json({
        error: `Konsultant javob bera olmadi (${message}). Iltimos, birozdan so'ng qayta urinib ko'ring.`,
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
