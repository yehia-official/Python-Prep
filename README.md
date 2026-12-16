<div align="center">

# Python Prep

### Learn Python by moving from concepts to practice.

**A bilingual learning experience combining structured lessons, interactive quizzes, code examples, and AI-assisted explanations and study feedback.**

[![Live demo](https://img.shields.io/badge/Live%20Demo-Open%20Python%20Prep-2563EB?style=for-the-badge)](https://python-prep.netlify.app/)
[![CI](https://github.com/yehia-official/Python-Prep/actions/workflows/typecheck.yml/badge.svg)](https://github.com/yehia-official/Python-Prep/actions/workflows/typecheck.yml)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![AI](https://img.shields.io/badge/AI-Google%20Genkit-4285F4?logo=google&logoColor=white)](https://genkit.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-3DA639)](License)

[Open the app](https://python-prep.netlify.app/) · [Learning journey](#-the-learning-journey) · [Run locally](#-run-locally) · [AI features and limitations](#-ai-features--important-limitations)

</div>

---

## 
<p align="center">
  <img src="assets/readme-hero.svg" alt="Python Prep learning journey" width="100%" />
</p>

Learning Python should feel like making progress, not collecting pages.

Python Prep is built around a practical loop: study a concept, inspect an example, try a question, and get guidance on what to focus on next.

The platform brings that loop into one bilingual experience for learners who want a clear route from fundamentals to more advanced Python topics — with AI support where it can help explain or guide, rather than replacing the work of learning.

## ✦ The learning journey

```mermaid
flowchart TD
    A["Choose language<br/>Arabic or English"] --> B["Follow a structured lesson"]
    B --> C["Read concept + code example"]
    C --> D["Try the lesson quiz"]
    D --> E["Receive feedback"]
    E --> F["Review pace suggestion"]
    F -->|Keep learning| B
    C --> G["Ask AI to explain a snippet"]
    G --> B
```

## A curriculum with a clear progression

The curriculum contains **45 lessons** organized into three learning stages:

```mermaid
flowchart LR
    A["Beginner<br/>15 lessons"] --> B["Intermediate<br/>15 lessons"]
    B --> C["Advanced<br/>15 lessons"]
```

Each lesson brings together:
- A title, description, and focused learning content.
- A code example to make the concept concrete.
- A quiz with answer options and a correct answer.
- A pacing signal used by the learning experience.

Arabic and English curriculum data are maintained separately and normalized into the same three-stage structure for the UI.

## What learners can do

| Learning tool | Learner benefit |
| --- | --- |
| **Structured lessons** | Move through Python topics in a sequence instead of guessing what to learn next. |
| **Code examples** | Connect explanations to readable snippets. |
| **Interactive quizzes** | Check understanding as part of the lesson. |
| **AI code explanations** | Ask for a step-by-step explanation of a Python snippet. |
| **Pacing feedback** | Get an AI suggestion to keep the current pace, move faster, or slow down based on quiz results. |
| **Code output preview** | Explore an AI-generated prediction of what a snippet may output. |
| **Arabic / English experience** | Learn using the available locale and direction-aware interface. |

## AI-assisted learning flow

```mermaid
flowchart TB
    A["Learner activity"] --> B{"What help is needed?"}
    B -->|Understand code| C["Explain-code flow"]
    B -->|Check a quiz| D["Lesson-pacing flow"]
    B -->|Explore output| E["Output-preview flow"]
    C --> F["Genkit + Google AI"]
    D --> F
    E --> F
    F --> G["Structured guidance for the UI"]
```

The AI layer is implemented with Google Genkit and the Google AI plugin. The application validates inputs and uses structured flow schemas for its AI operations.

### Important: the code preview is not a Python runtime

The current code-playground flow asks an AI model to generate an expected output or error explanation. **It does not execute Python in a sandboxed interpreter.** The result can be incorrect and must not be treated as verified program execution.

Use a real Python interpreter for assignments, correctness checks, untrusted code, or anything that depends on exact runtime behavior.

## Built with

| Layer | Technology |
| --- | --- |
| Web application | Next.js 15 App Router |
| UI | React 18, Tailwind CSS, Radix UI-based components |
| Language | TypeScript |
| AI orchestration | Google Genkit |
| Model integration | Google AI / Gemini |
| Schema validation | Zod |
| Curriculum | Typed lesson models with Arabic and English locale data |

## Project structure

```text
Python-Prep/
├── docs/
│   └── blueprint.md
├── src/
│   ├── ai/
│   │   └── flows/
│   │       ├── explain-code.ts
│   │       ├── personalize-lesson-pacing.ts
│   │       └── run-python-code.ts
│   ├── app/
│   │   ├── [lang]/
│   │   └── actions.ts
│   ├── components/
│   │   └── learn/
│   ├── lib/
│   │   └── curriculum.ts
│   └── locales/
│       ├── ar.json
│       └── en.json
├── scripts/
│   ├── validate-curriculum.mjs
│   └── smoke-test.mjs
└── .github/workflows/
    └── typecheck.yml
```

## 🚀 Run locally

### Requirements

- Node.js 22 (the version used by the repository CI)
- npm

### Install

```bash
git clone https://github.com/yehia-official/Python-Prep.git
cd Python-Prep
npm ci
```

### Configure AI

Configure the Google AI credentials required by Google Genkit in your local environment before using AI-powered features. Keep credentials out of source control; use your local environment or your deployment platform's secret manager.

### Start the development server

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002).

### Run project checks

```bash
npm run validate:curriculum
npm run typecheck
npm run build
```

After building, run the production smoke test:

```bash
npm run start -- --port 3100
# In another terminal:
npm run test:smoke
```

The smoke test accepts `SMOKE_TEST_URL` to target a different local server URL.

## Quality gates

The GitHub Actions workflow runs a production-oriented verification path:

1. Install dependencies.
2. Validate the English and Arabic curriculum data.
3. Run TypeScript checks.
4. Build the production application.
5. Start the built app and smoke-test the root, English (`/en`), and Arabic (`/ar`) routes.

This checks curriculum consistency and application build/start behavior. It does not measure learning outcomes or guarantee AI-generated explanations are always correct.

## For educators and learning teams

Python Prep can serve as a starting point for a structured introductory Python experience. Before using it in a formal course or institution, review the curriculum against your syllabus, test the AI flows with representative learner prompts, decide how learner activity should be handled, and provide a real Python execution environment separately if your course requires code execution.

## Contributing

Issues and pull requests are welcome. Keep changes focused, explain the learner impact, and include verification steps for curriculum, language, AI-flow, or UI changes.

## License

MIT — see [License](License).

---

<div align="center">

**Build understanding one lesson at a time.**

Built by [Yehia Mohammed](https://github.com/yehia-official)

</div>
