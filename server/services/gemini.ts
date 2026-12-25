import { GoogleGenAI } from "@google/genai";
import { HttpError } from "../utils/errors";
import { isTransient, parseJsonText, toHttpError } from "../utils/geminiErrors";

// The .env file is loaded once, at the very top of server.ts
// (`import "dotenv/config"`), so this module just reads process.env.

type GenerateParams = Parameters<GoogleGenAI["models"]["generateContent"]>[0];

let client: GoogleGenAI | null = null;

export function getModel(): string {
  return process.env.GEMINI_MODEL || "gemini-helium";
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

// Created lazily so a missing key produces a readable API error instead of
// crashing the whole server the moment it starts.
export function getAI(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new HttpError(
      500,
      "GEMINI_API_KEY is missing on the server. Add it to the .env file in the project root, then restart `npm run dev`."
    );
  }
  if (!client) client = new GoogleGenAI({ apiKey });
  return client;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Single place every route calls Gemini through: one model name, retry on
// transient failures (overloaded / network blips), friendly errors otherwise.
export async function generate(params: Omit<GenerateParams, "model">) {
  const ai = getAI();
  const model = getModel();
  const maxAttempts = 3;

  for (let attempt = 1; ; attempt++) {
    try {
      return await ai.models.generateContent({ ...params, model });
    } catch (err) {
      if (isTransient(err) && attempt < maxAttempts) {
        console.warn(`Gemini call failed (attempt ${attempt}/${maxAttempts}), retrying...`);
        await sleep(800 * attempt);
        continue;
      }
      throw toHttpError(err, model);
    }
  }
}

export async function generateJson<T>(params: Omit<GenerateParams, "model">): Promise<T> {
  const response = await generate(params);
  return parseJsonText<T>(response.text);
}
