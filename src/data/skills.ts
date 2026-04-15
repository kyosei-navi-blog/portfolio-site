export type SkillGroup = {
  label: string;
  heading: string;
  items: string[];
  accent: "default" | "accent" | "neutral";
};

export const skillGroups: SkillGroup[] = [
  {
    label: "01 / Languages",
    heading: "言語・ランタイム",
    items: ["Python", "TypeScript", "JavaScript", "Go (learning)", "SQL"],
    accent: "accent",
  },
  {
    label: "02 / Frontend",
    heading: "フロントエンド",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion / motion",
      "GSAP",
    ],
    accent: "default",
  },
  {
    label: "03 / Backend / API",
    heading: "バックエンド",
    items: ["FastAPI", "NestJS", "Flask", "Prisma", "PostgreSQL"],
    accent: "default",
  },
  {
    label: "04 / AI / LLM",
    heading: "AI / LLM",
    items: [
      "Claude API (Anthropic)",
      "OpenAI API / Whisper",
      "LangChain",
      "FAISS / pgvector",
      "sentence-transformers",
      "Dify",
    ],
    accent: "accent",
  },
  {
    label: "05 / Automation",
    heading: "自動化・RPA",
    items: [
      "Selenium",
      "Playwright",
      "BeautifulSoup4",
      "Google Apps Script",
      "UiPath",
    ],
    accent: "default",
  },
  {
    label: "06 / Data & Infra",
    heading: "データ・インフラ",
    items: [
      "Pandas / NumPy",
      "scikit-learn",
      "GCP (Cloud Run / GCS)",
      "AWS (S3 / EC2 / DynamoDB)",
      "Vercel / Supabase",
      "Docker",
    ],
    accent: "neutral",
  },
];
