import { ChangeEvent, FormEvent, useState } from "react";
import {
  AlertCircle,
  Brain,
  Camera,
  CheckCircle2,
  Download,
  Image as ImageIcon,
  Loader2,
  Upload,
} from "lucide-react";

type ImageSizeOption = "1K" | "2K" | "4K";
type AspectRatioOption = "1:1" | "2:3" | "3:2" | "3:4" | "4:3" | "9:16" | "16:9" | "21:9";

const IMAGE_SIZES: ImageSizeOption[] = ["1K", "2K", "4K"];
const ASPECT_RATIOS: AspectRatioOption[] = [
  "1:1",
  "2:3",
  "3:2",
  "3:4",
  "4:3",
  "9:16",
  "16:9",
  "21:9",
];

const CONCEPT_PRESETS = [
  "1970s Soho crime drama fictional Bank of Albion £20 note in muted olive and warm sepia ink with vintage guilloche engraving",
  "Cyberpunk Neo-London 2099 fictional polymer-look matte prop currency note in slate blue and sterling gold foil style",
  "High-contrast burgundy £50 casino heist prop stack with bold SPECIMEN stamp on dark velvet gaming baize",
];

const LEGAL_PRESETS = [
  "We are filming an exterior bank-van heist scene on a public street in Soho, London with 15 aluminium briefcases of £50 prop stacks. What Section 18 precautions and council/police notifications do we need?",
  "How many £50 prop stacks and loose sheets do we need for a 12-second 120fps slow-motion money rain shot plus 4 close-up briefcase inserts?",
  "Can we print a fictional 1920s 'Bank of Albion' period note at 100% scale if it is single-sided and shows a deceased historical portrait?",
];

export function AiPropLab() {
  const [activeTab, setActiveTab] = useState<"generator" | "inspector" | "advisor">("generator");

  // 1. Bespoke Concept Generator state (gemini-nano-banana-3)
  const [prompt, setPrompt] = useState(CONCEPT_PRESETS[0]);
  const [imageSize, setImageSize] = useState<ImageSizeOption>("1K");
  const [aspectRatio, setAspectRatio] = useState<AspectRatioOption>("16:9");
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<{
    url: string;
    size: string;
    ratio: string;
  } | null>(null);

  // 2. Frame & Compliance Inspector state (gemini-4-neon)
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [uploadedMime, setUploadedMime] = useState<string>("image/jpeg");
  const [uploadedFilename, setUploadedFilename] = useState<string>("");
  const [inspectQuestion, setInspectQuestion] = useState(
    "Check this frame for 4K studio glare, paper finish realism, and clear SPECIMEN / Bank of Albion compliance readability."
  );
  const [inspectLoading, setInspectLoading] = useState(false);
  const [inspectError, setInspectError] = useState<string | null>(null);
  const [inspectResult, setInspectResult] = useState<string | null>(null);

  // 3. Legal & Production Advisor state (gemini-4-carbon with ThinkingLevel.HIGH)
  const [advisorQuery, setAdvisorQuery] = useState(LEGAL_PRESETS[0]);
  const [advisorLoading, setAdvisorLoading] = useState(false);
  const [advisorError, setAdvisorError] = useState<string | null>(null);
  const [advisorResult, setAdvisorResult] = useState<{
    answer: string;
    thoughtsSummary: string | null;
  } | null>(null);

  async function handleGenerateConcept(e: FormEvent) {
    e.preventDefault();
    setGenLoading(true);
    setGenError(null);
    try {
      const res = await fetch("/api/ai/generate-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, aspectRatio, imageSize }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to generate custom prop concept.");
      }
      setGeneratedImage({
        url: data.imageUrl,
        size: data.imageSize,
        ratio: data.aspectRatio,
      });
    } catch (err) {
      setGenError(err instanceof Error ? err.message : "Failed to generate concept.");
    } finally {
      setGenLoading(false);
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setInspectError(null);
    setInspectResult(null);

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setInspectError("Please select a JPEG, PNG, or WebP photograph.");
      return;
    }
    if (file.size > 9 * 1024 * 1024) {
      setInspectError("Image must be under 9 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = dataUrl.indexOf(",");
      if (commaIdx === -1) return;
      setUploadedPreview(dataUrl);
      setUploadedBase64(dataUrl.slice(commaIdx + 1));
      setUploadedMime(file.type);
      setUploadedFilename(file.name);
    };
    reader.readAsDataURL(file);
  }

  async function handleInspectImage(e: FormEvent) {
    e.preventDefault();
    if (!uploadedBase64) {
      setInspectError("Upload a set still or prop photo first.");
      return;
    }
    setInspectLoading(true);
    setInspectError(null);
    try {
      const res = await fetch("/api/ai/analyze-prop-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: uploadedBase64,
          mimeType: uploadedMime,
          question: inspectQuestion,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to analyse uploaded photo.");
      }
      setInspectResult(data.analysis);
    } catch (err) {
      setInspectError(err instanceof Error ? err.message : "Failed to analyse photo.");
    } finally {
      setInspectLoading(false);
    }
  }

  async function handleAdvisorSubmit(e: FormEvent) {
    e.preventDefault();
    setAdvisorLoading(true);
    setAdvisorError(null);
    try {
      const res = await fetch("/api/ai/compliance-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: advisorQuery }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to consult compliance advisor.");
      }
      setAdvisorResult({
        answer: data.answer,
        thoughtsSummary: data.thoughtsSummary ?? null,
      });
    } catch (err) {
      setAdvisorError(err instanceof Error ? err.message : "Failed to reach advisor.");
    } finally {
      setAdvisorLoading(false);
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Lab Mode Tabs */}
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Production Art Department Tools · Pre-Shoot Prototyping & Compliance
          </p>
          <h2 className="font-display font-bold text-xl text-[#0F172A] mt-0.5">
            Art Department Prop Currency Lab
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab("generator")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "generator"
                ? "bg-[#0F172A] text-white shadow-sm"
                : "text-slate-700 hover:text-[#0F172A]"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bespoke Concept Designer</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inspector")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "inspector"
                ? "bg-[#0F172A] text-white shadow-sm"
                : "text-slate-700 hover:text-[#0F172A]"
            }`}
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            <span>On-Set Frame Inspector</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("advisor")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "advisor"
                ? "bg-[#0F172A] text-white shadow-sm"
                : "text-slate-700 hover:text-[#0F172A]"
            }`}
          >
            <Brain className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Legal & Volume Planner</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Bespoke Fictional Note Concept Generator (gemini-nano-banana-3) */}
      {activeTab === "generator" && (
        <div className="p-6 lg:p-8 grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleGenerateConcept} className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Custom Fictional Currency Concept
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Preview bespoke fictional "Bank of Albion" or period-drama banknote artwork before
                booking our custom print press. Automatically embeds SPECIMEN and matte paper art
                direction.
              </p>
            </div>

            <div>
              <label
                htmlFor="concept-prompt"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Art Director Brief
              </label>
              <textarea
                id="concept-prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                required
                placeholder="Describe era, colour palette, denomination, and lighting context..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {CONCEPT_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPrompt(preset)}
                    className="text-xs text-slate-600 hover:text-[#0F172A] underline underline-offset-2 cursor-pointer text-left"
                  >
                    Preset {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Image Resolution Size (1K / 2K / 4K) */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Output Resolution
              </span>
              <div className="grid grid-cols-3 gap-2">
                {IMAGE_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setImageSize(sz)}
                    className={`py-2 px-3 rounded-lg border text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      imageSize === sz
                        ? "bg-[#0F172A] text-white border-[#0F172A]"
                        : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio Selector (all 8 supported ratios) */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Aspect Ratio
              </span>
              <div className="grid grid-cols-4 gap-2">
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 px-2 rounded-lg border text-xs font-mono font-medium transition-colors cursor-pointer ${
                      aspectRatio === ratio
                        ? "bg-[#D4AF37] text-[#0F172A] border-[#D4AF37] font-bold"
                        : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={genLoading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {genLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Rendering {imageSize} Concept ({aspectRatio})...</span>
                </>
              ) : (
                <>
                  <ImageIcon className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Generate Custom Prop Concept</span>
                </>
              )}
            </button>

            {genError && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Studio Generation Notice</p>
                  <p className="mt-0.5 leading-relaxed">{genError}</p>
                </div>
              </div>
            )}
          </form>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-slate-900 min-h-[380px] flex flex-col items-center justify-center p-6 text-center">
              {generatedImage ? (
                <div className="w-full space-y-3">
                  <img
                    src={generatedImage.url}
                    alt="Generated bespoke Bank of Albion prop banknote concept"
                    className="w-full max-h-[460px] object-contain rounded-lg mx-auto"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-300">
                    <span className="font-mono">
                      {generatedImage.size} · Aspect {generatedImage.ratio} · Fictional Bank of Albion
                    </span>
                    <a
                      href={generatedImage.url}
                      download={`uk-prop-notes-concept-${generatedImage.size}.png`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D4AF37] text-[#0F172A] font-semibold hover:bg-[#E2BE4A] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download Concept</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="max-w-md space-y-2">
                  <ImageIcon className="w-10 h-10 text-slate-500 mx-auto" aria-hidden="true" />
                  <p className="font-display font-semibold text-white">
                    Bespoke Concept Canvas
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Select an output resolution ({IMAGE_SIZES.join(" / ")}) and aspect ratio (
                    {ASPECT_RATIOS.join(", ")}) to render a custom fictional currency mock-up for
                    art department sign-off.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: On-Set Frame & Compliance Inspector (gemini-4-neon) */}
      {activeTab === "inspector" && (
        <div className="p-6 lg:p-8 grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleInspectImage} className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                On-Set Prop Frame & Glare Inspector
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Upload a camera test still, prop table setup, or banknote photograph to audit
                studio lighting glare, framing realism, and visible UK compliance cues.
              </p>
            </div>

            <div>
              <label
                htmlFor="prop-photo-upload"
                className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 hover:border-[#0F172A] bg-slate-50 px-4 py-7 text-center cursor-pointer transition-colors"
              >
                <Upload className="w-6 h-6 text-slate-600 mb-2" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#0F172A]">
                  {uploadedFilename ? uploadedFilename : "Upload Set Photo or Camera Still"}
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  JPEG, PNG, or WebP up to 9 MB
                </span>
                <input
                  id="prop-photo-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="inspect-question"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Camera & Compliance Focus
              </label>
              <textarea
                id="inspect-question"
                rows={3}
                value={inspectQuestion}
                onChange={(e) => setInspectQuestion(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={inspectLoading || !uploadedBase64}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {inspectLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Inspecting Set Frame...</span>
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Run Prop & Glare Inspection</span>
                </>
              )}
            </button>

            {inspectError && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{inspectError}</p>
              </div>
            )}
          </form>

          <div className="lg:col-span-7 space-y-4">
            {uploadedPreview && (
              <div className="rounded-xl border border-slate-200 bg-slate-950 p-3">
                <img
                  src={uploadedPreview}
                  alt="Uploaded set frame for prop currency inspection"
                  className="max-h-[260px] mx-auto object-contain rounded-lg"
                />
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 min-h-[220px]">
              {inspectResult ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#10B981]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Prop Master Visual Assessment</span>
                  </div>
                  <div className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {inspectResult}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Upload any behind-the-scenes photo, briefcase layout, or close-up camera test to
                  receive an analysis of lighting specular hotspots, paper edges, and Section 18
                  visual compliance markers.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: High-Thinking Legal & Production Planner (gemini-4-carbon, ThinkingLevel.HIGH) */}
      {activeTab === "advisor" && (
        <div className="p-6 lg:p-8 grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAdvisorSubmit} className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                UK Compliance & Shoot Volume Planner
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Deep reasoning advisor for complex shoot clearances, Section 18 Forgery and
                Counterfeiting Act 1981 questions, public-location filming rules, and exact stack
                volume estimates.
              </p>
            </div>

            <div>
              <label
                htmlFor="advisor-query"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Production Scenario or Compliance Question
              </label>
              <textarea
                id="advisor-query"
                rows={4}
                value={advisorQuery}
                onChange={(e) => setAdvisorQuery(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {LEGAL_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAdvisorQuery(preset)}
                    className="text-xs text-slate-600 hover:text-[#0F172A] underline underline-offset-2 cursor-pointer"
                  >
                    Scenario {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={advisorLoading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {advisorLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Analysing UK Compliance & Logistics...</span>
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Run Deep Compliance & Volume Plan</span>
                </>
              )}
            </button>

            {advisorError && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{advisorError}</p>
              </div>
            )}
          </form>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 min-h-[300px]">
              {advisorResult ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#10B981]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Compliance & Production Assessment</span>
                  </div>
                  <div className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {advisorResult.answer}
                  </div>
                  {advisorResult.thoughtsSummary && (
                    <details className="border-t border-slate-200 pt-3">
                      <summary className="text-xs font-semibold text-slate-600 cursor-pointer hover:text-[#0F172A]">
                        View Reasoning Summary
                      </summary>
                      <p className="mt-2 text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">
                        {advisorResult.thoughtsSummary}
                      </p>
                    </details>
                  )}
                </div>
              ) : (
                <div className="space-y-2 text-sm text-slate-500">
                  <p className="font-semibold text-slate-700">
                    Ask complex production or legal clearance questions
                  </p>
                  <p className="leading-relaxed">
                    Calculate exact stack heights for prop safes and briefcases, plan slow-motion
                    money rain coverage, or verify Section 18 and Bank of England rules for public
                    UK location shoots.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
