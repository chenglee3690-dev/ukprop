import "dotenv/config";
import express, { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

const ALLOWED_ASPECT_RATIOS = new Set([
  "1:1",
  "2:3",
  "3:2",
  "3:4",
  "4:3",
  "9:16",
  "16:9",
  "21:9",
]);

const ALLOWED_IMAGE_SIZES = new Set(["1K", "2K", "4K"]);
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 180_000,
      headers: { "User-Agent": "aistudio-build" },
    },
  });
}

function handleGeminiError(res: Response, err: unknown, fallbackMsg: string) {
  const message =
    err instanceof Error ? err.message : typeof err === "string" ? err : fallbackMsg;
  const upper = message.toUpperCase();
  const isAuthOrQuota =
    upper.includes("PERMISSION_DENIED") ||
    upper.includes("API_KEY_INVALID") ||
    upper.includes("RESOURCE_EXHAUSTED") ||
    upper.includes("403") ||
    upper.includes("429") ||
    upper.includes("BILLING") ||
    upper.includes("QUOTA");

  const statusCode = upper.includes("429") || upper.includes("RESOURCE_EXHAUSTED")
    ? 429
    : upper.includes("403") || upper.includes("PERMISSION_DENIED")
      ? 403
      : 500;

  return res.status(statusCode).json({
    error: isAuthOrQuota
      ? "This AI Studio feature requires a billing-enabled Gemini API key in Settings > Secrets."
      : message || fallbackMsg,
    needsPaidKey: isAuthOrQuota,
  });
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "12mb" }));

  // 1. Bespoke Fictional Prop Banknote Concept Generator (gemini-nano-banana-3)
  app.post("/api/ai/generate-note", async (req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            "Gemini API key is not configured. Add a billing-enabled GEMINI_API_KEY in Settings > Secrets to generate custom prop artwork.",
          needsPaidKey: true,
        });
      }

      const rawPrompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
      const aspectRatio =
        typeof req.body?.aspectRatio === "string" && ALLOWED_ASPECT_RATIOS.has(req.body.aspectRatio)
          ? req.body.aspectRatio
          : "16:9";
      const imageSize =
        typeof req.body?.imageSize === "string" && ALLOWED_IMAGE_SIZES.has(req.body.imageSize)
          ? req.body.imageSize
          : "1K";

      if (!rawPrompt || rawPrompt.length > 2000) {
        return res.status(400).json({
          error: "Please provide a descriptive art direction prompt under 2,000 characters.",
        });
      }

      const compliantPrompt = [
        "Commercial studio product design concept for a completely fictional UK film prop currency.",
        "Issuing authority text MUST clearly read 'BANK OF ALBION' (never Bank of England).",
        "Must include bold, unmistakable 'SPECIMEN' and 'PROP USE ONLY' markings.",
        "Printed on non-polymer 120gsm anti-glare matte paper stock for 4K cinema camera lighting.",
        `Art director brief: ${rawPrompt}`,
      ].join(" ");

      const interaction = await ai.interactions.create({
        model: "gemini-nano-banana-3",
        input: compliantPrompt,
        response_format: {
          type: "image",
          aspect_ratio: aspectRatio,
          image_size: imageSize,
        },
        store: false,
      });

      let imageData = interaction.output_image?.data;
      let mimeType = interaction.output_image?.mime_type || "image/png";

      if (!imageData && Array.isArray(interaction.steps)) {
        for (const step of interaction.steps) {
          if (step.type === "model_output" && Array.isArray(step.content)) {
            for (const block of step.content) {
              if (block.type === "image" && block.data) {
                imageData = block.data;
                mimeType = block.mime_type || "image/png";
                break;
              }
            }
          }
          if (imageData) break;
        }
      }

      if (!imageData) {
        return res.status(502).json({
          error: "The image generator completed without returning an image buffer.",
        });
      }

      return res.json({
        imageUrl: `data:${mimeType};base64,${imageData}`,
        mimeType,
        aspectRatio,
        imageSize,
      });
    } catch (err) {
      return handleGeminiError(res, err, "Failed to generate prop banknote concept.");
    }
  });

  // 2. Prop Frame & Legal Compliance Image Inspector (gemini-4-neon)
  app.post("/api/ai/analyze-prop-image", async (req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            "Gemini API key is not configured. Add a billing-enabled GEMINI_API_KEY in Settings > Secrets to analyse set photography.",
          needsPaidKey: true,
        });
      }

      const imageBase64 =
        typeof req.body?.imageBase64 === "string" ? req.body.imageBase64.trim() : "";
      const mimeType =
        typeof req.body?.mimeType === "string" ? req.body.mimeType.trim() : "";
      const question =
        typeof req.body?.question === "string" && req.body.question.trim().length > 0
          ? req.body.question.trim().slice(0, 1500)
          : "Assess this prop currency setup for 4K camera glare, paper finish, framing, and visible Bank of England / Section 18 compliance cues (SPECIMEN markings, non-official issuing text, scale impression).";

      if (!imageBase64 || imageBase64.length > 14_000_000) {
        return res.status(400).json({ error: "Invalid or oversized image upload (max 10 MB)." });
      }
      if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        return res.status(400).json({
          error: "Unsupported image format. Please upload JPEG, PNG, or WebP.",
        });
      }

      const interaction = await ai.interactions.create({
        model: "gemini-4-neon",
        system_instruction:
          "You are a senior UK Film & TV Prop Master and Bank of England Reproduction Compliance Specialist at UK Prop Notes (ukpropnotes.co.uk). Provide structured, practical, camera-department feedback covering: (1) Lighting & 4K Anti-Glare Performance, (2) Visible Compliance Indicators (SPECIMEN/PROP USE ONLY markings, fictional issuing authority vs real currency risk), and (3) On-Set Dressing Recommendations. Note clearly that visual inspection is advisory and productions should carry their signed Compliance Certificate.",
        input: [
          {
            type: "image",
            mime_type: mimeType,
            data: imageBase64,
          },
          {
            type: "text",
            text: question,
          },
        ],
        store: false,
      });

      const analysis = interaction.output_text?.trim();
      if (!analysis) {
        return res.status(502).json({ error: "No analysis text returned by the model." });
      }

      return res.json({ analysis });
    } catch (err) {
      return handleGeminiError(res, err, "Failed to analyse prop currency image.");
    }
  });

  // 3. Complex UK Prop Compliance & Production Planner (gemini-4-carbon with ThinkingLevel.HIGH)
  app.post("/api/ai/compliance-advisor", async (req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            "Gemini API key is not configured. Add a billing-enabled GEMINI_API_KEY in Settings > Secrets to consult the Legal & Production Advisor.",
          needsPaidKey: true,
        });
      }

      const question =
        typeof req.body?.question === "string" ? req.body.question.trim() : "";

      if (!question || question.length > 3000) {
        return res.status(400).json({
          error: "Please enter a production or UK compliance question (max 3,000 characters).",
        });
      }

      const interaction = await ai.interactions.create({
        model: "gemini-4-carbon",
        system_instruction:
          "You are the Lead Compliance & Production Estimator for UK Prop Notes (ukpropnotes.co.uk), the UK supplier of cinema-grade legal prop banknotes. Ground every answer accurately in Section 18 of the Forgery and Counterfeiting Act 1981 and Bank of England banknote reproduction guidelines: (1) UK Prop Notes sheets are 25% smaller than genuine BoE notes (e.g., £50 prop is 110x58mm vs 146x77mm genuine; £20 prop is 104x55mm vs 139x73mm), (2) single-sided or clearly marked 'SPECIMEN' / 'PROP USE ONLY' with fictional 'Bank of Albion' artwork, (3) 120gsm uncoated matte anti-glare paper instead of polymer, no metallic security threads or holograms. Also help prop masters calculate stack volumes (100 notes per stack = ~11mm thick; standard aluminium prop briefcase holds 10 stacks = 1,000 notes; money rain requires ~2,000 loose notes per 10-second slow-motion drop). Be concise, structured, and authoritative.",
        input: question,
        generation_config: {
          thinking_level: "high",
        },
        store: false,
      });

      const thoughtSummaries: string[] = [];
      if (Array.isArray(interaction.steps)) {
        for (const step of interaction.steps) {
          if (step.type === "thought" && Array.isArray(step.summary)) {
            const text = step.summary
              .filter((c) => c.type === "text" && typeof c.text === "string")
              .map((c) => (c as { type: "text"; text: string }).text)
              .join("");
            if (text.trim()) {
              thoughtSummaries.push(text.trim());
            }
          }
        }
      }

      const answer = interaction.output_text?.trim();
      if (!answer) {
        return res.status(502).json({ error: "No advisory response returned by the model." });
      }

      return res.json({
        answer,
        thoughtsSummary: thoughtSummaries.join("\n\n") || null,
      });
    } catch (err) {
      return handleGeminiError(res, err, "Failed to run legal & production analysis.");
    }
  });

  // Mount Vite in development or serve built static files in production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`UK Prop Notes server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
