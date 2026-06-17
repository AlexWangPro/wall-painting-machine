import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOCALES_DIR = path.resolve(__dirname, '../src/locales');
const EN_PATH = path.join(LOCALES_DIR, 'en', 'translation.json');

const targetLanguages = [
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ar', name: 'Arabic' }
];

async function runTranslationPlugin() {
  console.log('🔄 Starting Automatic Translation Plugin...');
  
  if (!process.env.GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY is missing from environment variables.');
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const enContent = fs.readFileSync(EN_PATH, 'utf-8');

  for (const lang of targetLanguages) {
    console.log(`\nTranslating to ${lang.name} (${lang.code})...`);
    
    const prompt = `
You are a professional technical translator. Translate the following JSON localization file into ${lang.name}.
Ensure technical terms like "wall painting machine", "UV ink", "Epson printheads", and "ROI" are translated correctly into natural, professional ${lang.name}.
Keep the EXACT same JSON keys. ONLY return the translated JSON object. Do NOT wrap it in markdown block quotes (like \`\`\`json). Just the raw JSON.

English JSON:
${enContent}
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.2
        }
      });

      let translatedText = response.text || "{}";
      // Clean up markdown quotes if the model adds them anyway
      translatedText = translatedText.replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();

      const langDir = path.join(LOCALES_DIR, lang.code);
      if (!fs.existsSync(langDir)) {
        fs.mkdirSync(langDir, { recursive: true });
      }

      const outPath = path.join(langDir, 'translation.json');
      fs.writeFileSync(outPath, translatedText, 'utf-8');
      console.log(`✅ Successfully generated ${outPath}`);
    } catch (e) {
      console.error(`❌ Error translating to ${lang.name}:`, e.message);
    }
  }
  
  console.log('\n🎉 Automatic Translation Plugin completed successfully!');
}

runTranslationPlugin();
