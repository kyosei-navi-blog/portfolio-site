export type ProjectCategory =
  | "automation"
  | "ai"
  | "web"
  | "scraping"
  | "meta";

export type Project = {
  id: string;
  title: { ja: string; en: string };
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  industry?: string;
  summary: { ja: string; en: string };
  tech: string[];
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: "line-faq-bot",
    title: {
      ja: "教育機関向け LINE FAQチャットボット",
      en: "LINE FAQ Chatbot for Education",
    },
    category: "ai",
    categoryLabel: "AI / RAG",
    year: "2025",
    industry: "教育機関",
    summary: {
      ja: "Google SheetsのFAQをベクトル検索し、LINE経由で多言語回答するボット。日・英・中・韓対応。改修・GCPデプロイ・運用を担当。",
      en: "Multilingual FAQ bot (JP/EN/ZH/KR). Vector search over Sheets, served via LINE. Refactor, GCP deploy, ongoing ops.",
    },
    tech: [
      "Python",
      "FastAPI",
      "FAISS",
      "sentence-transformers",
      "GCP Cloud Run",
      "LINE Bot SDK",
    ],
    highlight: "多言語4カ国語対応",
  },
  {
    id: "inquiry-log-analysis",
    title: {
      ja: "保険業向け 問い合わせログ分析",
      en: "Inquiry Log Analyzer for Insurance",
    },
    category: "ai",
    categoryLabel: "ML / NLP",
    year: "2025",
    industry: "保険業",
    summary: {
      ja: "年間約60万件の顧客問い合わせを形態素解析、分類・グルーピングしてレポート化。月次レビューの元資料として運用。",
      en: "Morphological analysis and clustering over ~600k yearly customer inquiries. Feeds monthly review reports.",
    },
    tech: ["Python", "SudachiPy", "scikit-learn", "Pandas", "openpyxl"],
    highlight: "60万件/年を自動分類",
  },
  {
    id: "call-list-webapp",
    title: {
      ja: "営業支援 架電リスト管理Webアプリ",
      en: "Call List Management Web App",
    },
    category: "web",
    categoryLabel: "Web App",
    year: "2026",
    industry: "営業支援",
    summary: {
      ja: "リード管理・架電オペレーション・結果記録を一元化するモノレポ構成のWebアプリ。バックエンドを担当。",
      en: "Monorepo web app unifying leads, call operations, and outcome logs. Backend lead.",
    },
    tech: [
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Next.js",
      "Docker",
      "GCP",
    ],
    highlight: "モノレポ構成",
  },
  {
    id: "attendance-aggregator",
    title: {
      ja: "建設業向け 勤怠集計システム",
      en: "Attendance Aggregator for Construction",
    },
    category: "automation",
    categoryLabel: "Automation",
    year: "2025",
    industry: "建設業",
    summary: {
      ja: "Sheetsの勤怠を自動集計、Drive連携でフォルダ生成・権限管理。エラー通知をDiscord/LINEに送信。",
      en: "Aggregates timesheets from Sheets, generates Drive folders with ACLs, pipes errors to Discord/LINE.",
    },
    tech: [
      "Python",
      "Pandas",
      "Google Sheets API",
      "Google Drive API",
      "Discord.py",
      "LINE Bot SDK",
    ],
  },
  {
    id: "welfare-report-gen",
    title: {
      ja: "福祉系 帳票自動生成システム",
      en: "Welfare Report Auto-Generator",
    },
    category: "ai",
    categoryLabel: "AI Workflow",
    year: "2026",
    industry: "福祉",
    summary: {
      ja: "Google Forms入力→Dify AIワークフロー→帳票生成→Drive格納→メール通知の全工程を自動化。",
      en: "Forms → Dify AI workflow → report generation → Drive storage → email notification, fully automated.",
    },
    tech: ["Google Apps Script", "Dify API", "Google Forms", "Google Drive"],
  },
  {
    id: "blog-ai-writer",
    title: {
      ja: "ブログ記事自動生成・投稿ツール",
      en: "AI Blog Writer & Auto-Poster",
    },
    category: "ai",
    categoryLabel: "AI Tool",
    year: "2025",
    summary: {
      ja: "キーワード取得→競合分析→Claudeで記事生成→WordPress自動投稿の一連を自動化。",
      en: "Keyword research → competitor analysis → Claude-generated article → WordPress auto-post pipeline.",
    },
    tech: [
      "Python",
      "Claude API",
      "WordPress REST API",
      "Google Sheets API",
      "BeautifulSoup4",
    ],
  },
  {
    id: "translate-voice",
    title: {
      ja: "音声翻訳AIアプリ",
      en: "Voice Translator AI App",
    },
    category: "ai",
    categoryLabel: "AI App",
    year: "2023",
    summary: {
      ja: "マイク入力 → Whisperで音声認識 → 翻訳結果を即座に返す、個人開発のデスクトップアプリ。",
      en: "Personal desktop app: mic input → Whisper speech-to-text → instant translation.",
    },
    tech: ["Python", "Whisper API", "OpenAI API"],
  },
  {
    id: "resume-project",
    title: {
      ja: "転職活動自動化システム",
      en: "Job-Hunt Automation System",
    },
    category: "meta",
    categoryLabel: "Personal",
    year: "2026",
    summary: {
      ja: "転職サイトのスカウトをスクレイピング→AIで分析→Sheets出力。履歴書・職務経歴書も同リポジトリで一元管理。",
      en: "Scrapes job-site scouts, runs AI analysis, outputs to Sheets. Resume sources live in the same repo.",
    },
    tech: ["Python", "Claude API", "Google Sheets API", "Playwright"],
    highlight: "このサイトの元データ",
  },
];
