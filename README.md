# Ghost User - Email Assistant

## 🚀 Hızlı Başlangıç

### 1. Backend Kurulumu (Python)

```bash
# Bağımlılıkları yükle
pip install -r requirements.txt

# Playwright browser'ı kur
playwright install chromium

# Ollama'yı başlat (başka bir terminalde)
ollama serve

# Ollama modelini indir (ilk kez)
ollama pull llama3.2
```

### 2. Frontend Kurulumu (React)

```bash
cd "Ghost User UI"

# Bağımlılıkları yükle
npm install
# veya
pnpm install
```

### 3. Çalıştırma

**Backend:**
```bash
# Terminal 1: Ollama
ollama serve

# Terminal 2: FastAPI Backend
python3 api.py
# API: http://localhost:8000
```

**Frontend:**
```bash
# Terminal 3: React Frontend
cd "Ghost User UI"
npm run dev
# UI: http://localhost:3000
```

## 📁 Proje Yapısı

```
Project2/
├── api.py                 # FastAPI backend
├── main.py               # Gmail/Ollama işleyici
├── requirements.txt      # Python bağımlılıkları
├── .env                  # Yapılandırma
└── Ghost User UI/        # React frontend
    ├── app/
    │   └── page.tsx      # Ana uygulama
    ├── components/
    │   └── ghost-user/   # UI componentleri
    └── lib/
        └── types.ts      # TypeScript tipleri
```

## 🔧 Yapılandırma

`.env` dosyasını düzenleyin:

```bash
CHROME_USER_DATA_DIR=/Users/YOUR_USERNAME/Library/Application Support/Google/Chrome/Default
GMAIL_ADDRESS=your_email@gmail.com
OLLAMA_MODEL=llama3.2
```

## 🌟 Özellikler

- ✅ Gmail okunmamış mailler taraması
- 🤖 Ollama ile akıllı email sınıflandırması
- 🎨 Modern React UI (Next.js + TypeScript)
- 📬 Otomatik taslak cevap oluşturma
- 🔒 Asla otomatik mail göndermiyor
- 🎯 Filtreleme: İş fırsatları, Mülakatlar, Önemli mailler

## 📡 API Endpoints

- `POST /api/scan` - Email tarama
- `POST /api/generate-replies` - Cevap oluşturma
- `GET /api/health` - Sağlık kontrolü

## 🎯 Kullanım Akışı

1. **Yapılandırma:** Gmail taranacak mail sayısı ve filtre tipi seç
2. **İnceleme:** Taranan mailleri gör, hangilerine cevap istediğini seç
3. **İlerleme:** Seçilen maillere otomatik cevap oluşturulsun
4. **Tamamla:** Gmail'de taslakları kontrol et!
