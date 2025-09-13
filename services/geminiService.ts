// src/services/geminiService.ts
import {
  GoogleGenerativeAI,
  SchemaType,
  type Content,
  type GenerateContentRequest,
  type Schema,
} from "@google/generative-ai";

import type {
  Book,
  RecommendationParams,
  Activity,
  ReadingPlanItem,
  EducationModel,
} from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;
if (!API_KEY) console.error("[geminiService] Missing VITE_GEMINI_API_KEY");
const genAI = new GoogleGenerativeAI(API_KEY || "");

const MODEL_CANDIDATES = ["gemini-1.5-flash", "gemini-1.5-pro"] as const;

const BASE_GEN_CFG = {
  temperature: 0.4,
  topP: 0.95,
  maxOutputTokens: 2048,
} as const;

async function withRetry<T>(
  task: (modelName: string) => Promise<T>,
  { retries = 3, baseDelay = 600 }: { retries?: number; baseDelay?: number } = {}
): Promise<T> {
  let lastErr: any;
  for (const modelName of MODEL_CANDIDATES) {
    for (let i = 0; i <= retries; i++) {
      try {
        return await task(modelName);
      } catch (err: any) {
        lastErr = err;
        const code = (err?.status || err?.code || err?.error?.code) ?? 0;
        if (code === 404) break;
        if (i < retries && (code === 429 || code === 500 || code === 503)) {
          const delay = baseDelay * Math.pow(2, i) + Math.floor(Math.random() * 200);
          await new Promise((r) => setTimeout(r, delay));
          continue;
        }
        break;
      }
    }
  }
  throw lastErr;
}

function extractJson(text: string): any {
  const trimmed = (text || "").trim();
  if (!trimmed) throw new Error("Empty response from model.");
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return JSON.parse(trimmed);
  const match = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (match?.[1]) return JSON.parse(match[1]);
  const start = Math.min(...["{", "["].map(s => (trimmed.indexOf(s) === -1 ? Number.MAX_SAFE_INTEGER : trimmed.indexOf(s))));
  const end = Math.max(trimmed.lastIndexOf("}"), trimmed.lastIndexOf("]"));
  if (start !== Number.MAX_SAFE_INTEGER && end > start) return JSON.parse(trimmed.slice(start, end + 1));
  throw new Error("Model did not return valid JSON.");
}

async function generateJson<T>(prompt: string, schema: Schema, opts?: Partial<typeof BASE_GEN_CFG>): Promise<T> {
  return withRetry<T>(async (modelName) => {
    const model = genAI.getGenerativeModel({ model: modelName });
    const request: GenerateContentRequest = {
      contents: [{ role: "user", parts: [{ text: prompt }] }] as Content[],
      generationConfig: { ...BASE_GEN_CFG, ...opts, responseMimeType: "application/json", responseSchema: schema } as any,
    };
    const result = await model.generateContent(request);
    const text = result.response?.text?.() ?? "";
    return extractJson(text) as T;
  });
}

const bookSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    title: { type: SchemaType.STRING },
    author: { type: SchemaType.STRING },
    coverImageUrl: { type: SchemaType.STRING },
    keywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
    oneLineReview: { type: SchemaType.STRING },
    recommendationReason: { type: SchemaType.STRING },
    activitySuitability: { type: SchemaType.STRING },
  },
  required: ["title","author","coverImageUrl","keywords","oneLineReview","recommendationReason","activitySuitability"],
};

const preActivitySchema: Schema = {
  type: SchemaType.ARRAY,
  items: {
    type: SchemaType.OBJECT,
    properties: {
      name: { type: SchemaType.STRING },
      description: { type: SchemaType.STRING },
      type: { type: SchemaType.STRING, enum: ["cover_explorer","kwl_board","keyword_mindmap","research_mission"] },
      tags: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
    },
    required: ["name","description","type","tags"],
  },
};

const planItemSchema: Schema = {
  type: SchemaType.ARRAY,
  items: {
    type: SchemaType.OBJECT,
    properties: {
      session: { type: SchemaType.STRING },
      goal: { type: SchemaType.STRING },
      worksheetTitle: { type: SchemaType.STRING },
      worksheetType: {
        type: SchemaType.STRING,
        enum: ["SEQUENTIAL_SUMMARY","THEMATIC_EVIDENCE","ROLE_SHEET_ANALYST","ROLE_SHEET_DETECTIVE","PROJECT_PLANNER","GENERAL_DISCUSSION"],
      },
    },
    required: ["session","goal","worksheetTitle","worksheetType"],
  },
};

export const fetchBookRecommendations = async (params: RecommendationParams): Promise<Book[]> => {
  const { grade, region, categories, goal } = params;
  const prompt = `
다음 조건에 맞는 '온책읽기' 도서 10권을 추천해줘.

[조건]
- 대상 학년: ${grade}
- 지역 정보: ${region}
- 관심 카테고리: ${categories?.join(", ") || "-"}
- 수업 목표: ${goal}

[제외]
- 과도하게 유명한 책(예: 아몬드, 시간을 파는 상점)은 제외

[출력]
- 아래 스키마(JSON 배열)만 반환
`;
  const arr = await generateJson<Book[]>(prompt, { type: SchemaType.ARRAY, items: bookSchema });
  return (arr || []).map(b => ({ ...b, coverImageUrl: b.coverImageUrl || "", keywords: Array.isArray(b.keywords) ? b.keywords.slice(0,5) : [] }));
};

export const searchAndAnalyzeBook = async (searchTerm: string): Promise<Book> => {
  const prompt = `
'${searchTerm}' 제목으로 알려진 책을 교육적 활용 관점에서 정리해줘.
비슷한 제목이 여러 개일 경우 교육적 활용도가 높은 대표작 하나를 택해.
반드시 아래 스키마(JSON)로만 출력.
`;
  const book = await generateJson<Book>(prompt, bookSchema);
  return { ...book, coverImageUrl: book.coverImageUrl || "", keywords: Array.isArray(book.keywords) ? book.keywords.slice(0,5) : [] };
};

export const fetchPreReadingActivities = async (book: Book): Promise<Activity[]> => {
  const prompt = `
'${book.title}' (${book.author}) 읽기 전 단계.
다음 4유형을 각각 1개씩 제시해: cover_explorer, kwl_board, keyword_mindmap, research_mission.
각 활동은 학생 안내가 명확해야 하며, JSON 배열로만 반환.
`;
  const acts = (await generateJson<Activity[]>(prompt, preActivitySchema)) || [];
  const seen = new Set<string>();
  const unique = acts.filter(a => { if (!a?.type || seen.has(a.type)) return false; seen.add(a.type); return true; });
  return unique.slice(0, 4);
};

export const generateDuringReadingPlan = async (
  book: Book,
  settings: { totalSessions: number; model: EducationModel }
): Promise<ReadingPlanItem[]> => {
  const { totalSessions, model } = settings;
  const modelDesc: Record<EducationModel,string> = {
    sequential: "표준 순차 모델: 텍스트를 사건/장 단위로 요약·분석하며 핵심 요소를 누적 학습",
    thematic: "주제 탐구 모델: 주제를 중심으로 텍스트 증거를 모으고 토론/글쓰기로 확장",
    collaborative: "역할 협동 모델: 분석가/탐정/연결자 등 역할 분담 후 협력 분석",
    project: "프로젝트 연계 모델: 텍스트 내용과 현실 과제를 연결해 산출물 제작",
  };
  const prompt = `
'${book.title}' (${book.author}) 독서 중 활동 계획을 총 ${totalSessions}차시로 설계해줘.

[교육 모델]
${modelDesc[model]}

[요구]
- 각 차시는 JSON 객체로: session, goal, worksheetTitle, worksheetType
- worksheetType은 다음 중 하나:
  SEQUENTIAL_SUMMARY, THEMATIC_EVIDENCE, ROLE_SHEET_ANALYST, ROLE_SHEET_DETECTIVE, PROJECT_PLANNER, GENERAL_DISCUSSION
- 결과는 JSON 배열만
`;
  const plan = await generateJson<ReadingPlanItem[]>(prompt, planItemSchema);
  return Array.isArray(plan) ? plan : [];
};
