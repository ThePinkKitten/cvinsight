# ◈ CVInsight — AI Resume Analyzer

<div align="center">

**Hệ thống phân tích CV thông minh bằng AI**

[![.NET 9](https://img.shields.io/badge/.NET-9.0-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![Angular 21](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

</div>

---

## ✨ Features

### 📄 Resume Checker
- **Upload & Extract** — Hỗ trợ PDF, DOC, DOCX với trích xuất text tự động
- **PII Masking** — Tự động ẩn thông tin cá nhân (SĐT, email, CCCD) trước khi gửi AI
- **AI Matching** — So sánh CV với Job Description, tính điểm phù hợp và liệt kê keywords khớp/thiếu
- **AI Feedback** — Phân tích chi tiết các vấn đề trong CV và đề xuất cải thiện (Trước/Sau)

### 🏢 Company Reviews
- **Multi-source Aggregation** — Thu thập đánh giá từ **Note8.vn**, **ReviewCongTy.vn**, **Indeed**, **Glassdoor**
- **AI Summarization** — Tổng hợp ưu/nhược điểm bằng AI từ hàng chục review thực tế
- **Rating Visualization** — Hiển thị điểm số, biểu đồ đánh giá theo từng tiêu chí

### 📋 History
- Lưu trữ lịch sử phân tích CV và tra cứu công ty trên trình duyệt (localStorage)
- Xem lại kết quả bất cứ lúc nào, không cần phân tích lại

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Angular 21, GSAP animations, Vanilla CSS (Sakura theme) |
| **Backend** | .NET 9 (ASP.NET Core), C# |
| **AI Engine** | Google Gemini (OpenAI-compatible API) |
| **Resume Parsing** | PdfPig (PDF), NPOI (Word) |
| **Web Scraping** | HtmlAgilityPack, Firecrawl API |
| **Security** | PII regex masking, rate limiting, file validation |

---

## 🚀 Getting Started

### Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js 20+](https://nodejs.org/) & npm
- API Key — [Google AI Studio](https://aistudio.google.com/apikey) (free tier available)
- *(Optional)* [Firecrawl](https://firecrawl.dev/) API key — for Indeed/Glassdoor scraping

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/nupniichan/CVInsight.git
cd CVInsight

# 2. Setup backend environment
cp cvinsight.Server/.env.example cvinsight.Server/.env
# Edit .env and fill in your API keys

# 3. Install frontend dependencies
cd cvinsight.client
npm install
cd ..

# 4. Run backend (Terminal 1)
cd cvinsight.Server
dotnet run

# 5. Run frontend (Terminal 2)
cd cvinsight.client
npm start
```

Open **http://localhost:4200** in your browser.

---

## 📁 Project Structure

```
CVInsight/
├── cvinsight.Server/          # .NET 9 Backend
│   ├── Controllers/           # API endpoints
│   ├── Interfaces/            # Service contracts
│   ├── Models/                # Data models
│   ├── Services/              # Business logic
│   │   ├── Llm/               # LLM client (OpenAI-compatible)
│   │   └── Scrapers/          # Indeed, Glassdoor, Firecrawl
│   ├── Utils/                 # Helpers, prompts, DI registration
│   ├── Program.cs             # App entry point
│   └── .env.example           # Environment template
├── cvinsight.client/          # Angular 21 Frontend
│   └── src/
│       ├── app/
│       │   ├── pages/         # Home, Resume Checker, Company Reviews, History
│       │   └── services/      # API service, History service
│       └── styles.css         # Sakura design system
├── LICENSE
└── README.md
```

---

## 🔒 Security

- **PII Masking** — Phone numbers, emails, ID numbers are redacted before sending to AI
- **Rate Limiting** — 15 requests/minute per client
- **File Validation** — Only `.pdf`, `.doc`, `.docx` accepted, max 5MB
- **No Database** — No user data stored server-side; history is browser-local only

---

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/ResumeExtractor/extract` | Upload & extract text from resume |
| `POST` | `/api/ResumeAnalysis/analyze` | AI analysis (matching + feedback) |
| `POST` | `/api/company-reviews` | Search company reviews across sources |

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).
