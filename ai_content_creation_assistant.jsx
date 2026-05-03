import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, FileText, Video, ShoppingBag, Wand2, Copy, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MODULES = [
  {
    id: "article",
    name: "Article Generator",
    icon: FileText,
    placeholder: "Example: How beginners can use AI to improve learning efficiency",
    description: "Generate structured long-form articles with title, outline, body, and summary.",
  },
  {
    id: "video",
    name: "Short Video Script",
    icon: Video,
    placeholder: "Example: 60-second video introducing an AI productivity tool",
    description: "Generate hooks, scene-by-scene scripts, voiceover, and closing CTA.",
  },
  {
    id: "product",
    name: "Product Copywriting",
    icon: ShoppingBag,
    placeholder: "Example: A portable coffee cup for office workers and students",
    description: "Generate selling points, ad copy, Xiaohongshu-style posts, and slogans.",
  },
];

const toneOptions = ["Professional", "Warm", "Creative", "Persuasive", "Minimal"];

function makeArticle(topic, tone) {
  return `# ${topic || "AI Content Creation System"}\n\n## 1. Core Idea\nThis article explains ${topic || "how AI can support content creation"} from a ${tone.toLowerCase()} perspective. The goal is to turn scattered ideas into clear, structured, and publishable content.\n\n## 2. Target Audience\n- Beginners who want faster content production\n- Creators who need repeatable writing workflows\n- Small teams that want consistent brand communication\n\n## 3. Content Outline\n1. Problem background\n2. Main solution\n3. Practical workflow\n4. Example use cases\n5. Final conclusion\n\n## 4. Draft Content\nIn the current content environment, creators often face three problems: lack of ideas, slow drafting, and inconsistent style. An AI content creation assistant can improve the process by helping users brainstorm, organize, expand, and polish content in one workflow.\n\nFirst, the user enters a topic or rough idea. The system analyzes the intent and generates a clear outline. Then it expands each section into readable paragraphs. Finally, it optimizes the language based on the selected tone, making the content more suitable for publishing.\n\nThis approach is useful for articles, social posts, product introductions, learning notes, and marketing campaigns. Instead of replacing creativity, AI becomes a creative partner that helps users move faster from idea to finished work.\n\n## 5. Summary\nAI-assisted creation is not only about generating text. It is about building a repeatable workflow that improves efficiency, consistency, and output quality.`;
}

function makeVideo(topic, tone) {
  return `# Short Video Script: ${topic || "AI Content Creation Assistant"}\n\n## Video Length\n60 seconds\n\n## Style\n${tone}\n\n## Hook\n"Still spending hours writing content from scratch? Here is a smarter way."\n\n## Scene 1: Pain Point\nVisual: Creator staring at a blank screen.\nVoiceover: "Every creator faces the same problem: ideas are messy, drafts are slow, and editing takes too much time."\n\n## Scene 2: Solution\nVisual: User enters a topic into the AI assistant.\nVoiceover: "With this AI content creation assistant, you only need to enter one topic."\n\n## Scene 3: Workflow\nVisual: Three cards appear: Outline, Draft, Polish.\nVoiceover: "The system automatically creates an outline, expands the content, and optimizes the final style."\n\n## Scene 4: Results\nVisual: Article, video script, and product copy appear on screen.\nVoiceover: "It supports articles, short video scripts, and marketing copywriting."\n\n## Closing CTA\nVisual: Final interface with generated content.\nVoiceover: "Turn your ideas into ready-to-use content in minutes."`;
}

function makeProduct(topic, tone) {
  return `# Product Copywriting: ${topic || "AI Productivity Tool"}\n\n## Product Positioning\nA practical product designed for users who want higher efficiency and better daily output.\n\n## Core Selling Points\n1. Easy to use: suitable for beginners\n2. Efficient workflow: reduces repetitive work\n3. Multi-scenario support: useful for study, work, and creation\n4. Consistent output: keeps content organized and polished\n\n## Short Ad Copy\n"From idea to finished content, faster than ever."\n\n## Xiaohongshu-Style Post\nI recently tried a tool for ${topic || "AI-assisted creation"}, and it really improved my workflow. The best part is that I do not need to start from zero. I enter a topic, choose a style, and it gives me a structured result that I can directly edit and publish.\n\nFor people who often write articles, video scripts, or product descriptions, this kind of assistant can save a lot of time. It feels like having a creative partner beside you.\n\n## Slogans\n- Create faster, polish smarter.\n- One idea, multiple content formats.\n- Your AI partner for daily creation.\n\n## Tone Recommendation\nUse a ${tone.toLowerCase()} tone to make the content more attractive to the target audience.`;
}

function generateContent(type, topic, tone) {
  if (type === "article") return makeArticle(topic, tone);
  if (type === "video") return makeVideo(topic, tone);
  return makeProduct(topic, tone);
}

export default function App() {
  const [module, setModule] = useState("article");
  const [topic, setTopic] = useState("AI content creation assistant for multi-scenario automatic generation");
  const [tone, setTone] = useState("Professional");
  const [output, setOutput] = useState("");

  const currentModule = useMemo(() => MODULES.find((item) => item.id === module), [module]);
  const Icon = currentModule.icon;

  const handleGenerate = () => {
    setOutput(generateContent(module, topic, tone));
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
  };

  const handleReset = () => {
    setTopic("");
    setTone("Professional");
    setOutput("");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-sm">
            <Sparkles className="h-4 w-4" />
            AI Workflow Demo Project
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            AI Content Creation Assistant
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            A no-code style multi-scenario generation system for articles, short video scripts,
            and product copywriting. Built as a complete front-end demo.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="rounded-2xl shadow-sm lg:col-span-1">
            <CardContent className="p-5">
              <h2 className="mb-4 text-xl font-semibold">Creation Modules</h2>
              <div className="space-y-3">
                {MODULES.map((item) => {
                  const ItemIcon = item.icon;
                  const active = module === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setModule(item.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        active ? "border-slate-900 bg-white shadow-sm" : "border-slate-200 bg-slate-100 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-white p-2 shadow-sm">
                          <ItemIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="mt-1 text-sm text-slate-500">{item.description}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm lg:col-span-2">
            <CardContent className="p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-slate-100 p-3">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{currentModule.name}</h2>
                  <p className="text-sm text-slate-500">Enter a topic and generate structured content.</p>
                </div>
              </div>

              <label className="mb-2 block text-sm font-medium">Topic or product description</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={currentModule.placeholder}
                className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none focus:border-slate-900"
              />

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">Output tone</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-white p-3 outline-none focus:border-slate-900"
                  >
                    {toneOptions.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end gap-3">
                  <Button onClick={handleGenerate} className="h-12 flex-1 rounded-2xl">
                    <Wand2 className="mr-2 h-4 w-4" /> Generate
                  </Button>
                  <Button onClick={handleReset} variant="outline" className="h-12 rounded-2xl">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 rounded-2xl shadow-sm">
          <CardContent className="p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Generated Output</h2>
                <p className="text-sm text-slate-500">Copy this result into your project documentation or screenshots.</p>
              </div>
              <Button onClick={handleCopy} variant="outline" className="rounded-2xl" disabled={!output}>
                <Copy className="mr-2 h-4 w-4" /> Copy
              </Button>
            </div>
            <pre className="min-h-80 whitespace-pre-wrap rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-800">
              {output || "Click Generate to create content here."}
            </pre>
          </CardContent>
        </Card>

        <Card className="mt-6 rounded-2xl shadow-sm">
          <CardContent className="p-5">
            <h2 className="mb-3 text-xl font-semibold">Workflow Logic</h2>
            <div className="grid gap-3 md:grid-cols-4">
              {["User Input", "Intent Analysis", "Content Generation", "Style Optimization"].map((step, index) => (
                <div key={step} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="mb-2 text-sm text-slate-500">Step {index + 1}</div>
                  <div className="font-medium">{step}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
