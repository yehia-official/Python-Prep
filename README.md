<div align="center">

# Python Prep

**An interactive Python learning platform with structured lessons, quizzes, and AI-assisted feedback.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Python%20Prep-2563EB?style=for-the-badge)](https://python-prep.netlify.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15.3.3-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Genkit](https://img.shields.io/badge/AI-Google%20Genkit-4285F4?style=flat-square&logo=google&logoColor=white)](https://genkit.dev/)
[![License](https://img.shields.io/badge/License-MIT-3DA639?style=flat-square)](./License)
[![CI](https://github.com/yehia-official/Python-Prep/actions/workflows/typecheck.yml/badge.svg)](https://github.com/yehia-official/Python-Prep/actions/workflows/typecheck.yml)

</div>

---

## Overview

Python Prep is a learning experience built around short lessons, hands-on examples, quizzes, and AI-assisted guidance. The curriculum is organized into 45 lessons and the interface includes dedicated learning pages, lesson navigation, and a code playground.

**[Open the live demo](https://python-prep.netlify.app/)**

## What is included

- **Structured curriculum:** 45 lessons covering Python fundamentals through more advanced topics.
- **Interactive quizzes:** knowledge checks alongside the lesson material.
- **AI code explanations:** send a Python snippet to the Gemini-powered explanation flow for a step-by-step explanation.
- **Personalized learning feedback:** quiz results are sent to an AI flow that suggests whether to keep the current pace, move faster, or slow down.
- **Code playground:** submit a code snippet and receive an AI-generated output preview.

> **Code playground limitation:** the current Run Code server action asks Gemini to generate the expected output. It does not execute Python in a sandboxed interpreter, so its output can be inaccurate and should not be treated as verified program execution.

## How it works

```text
Lesson content
     |
     +--> Code example --> AI-assisted output preview
     |
     +--> Quiz answers --> Gemini feedback --> Pacing suggestion
     |
     +--> Ask for help --> Gemini explanation --> Step-by-step guidance
```

The AI flows are implemented with Google Genkit and the Google AI plugin. The UI uses the Next.js App Router and React components.

## Technology

| Area | Technology |
| --- | --- |
| Application | Next.js 15, React 18 |
| Language | TypeScript |
| Styling and UI | Tailwind CSS, Radix UI-based components |
| AI orchestration | Google Genkit |
| Model provider | Google AI / Gemini |
| Validation | Zod |
| Development checks | TypeScript compiler |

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
│   │   ├── actions.ts
│   │   └── ...
│   ├── components/
│   │   └── learn/
│   ├── lib/
│   │   └── curriculum.ts
│   └── locales/
│       ├── en.json
│       └── ar.json
├── scripts/
│   ├── validate-curriculum.mjs
│   └── smoke-test.mjs
├── .github/
│   └── workflows/
│       └── typecheck.yml
├── package.json
└── tsconfig.json
```

## Run locally

### Requirements

- Node.js 20
- npm

### Install

```bash
git clone https://github.com/yehia-official/Python-Prep.git
cd Python-Prep
npm ci
```

### Start the development server

```bash
npm run dev
```

Then open http://localhost:9002.

### Run the checks

```bash
npm run validate:curriculum
npm run typecheck
npm run build
```

GitHub Actions runs the curriculum validator and TypeScript checks on pushes to main and on pull requests targeting main.

GitHub Actions runs the curriculum validator, TypeScript checks, and a production build. It then starts the built application and smoke-tests the root, English (`/en`), and Arabic (`/ar`) routes over HTTP. Run `npm run test:smoke` after `npm run build` to repeat the same production-server check locally.

## AI configuration

The AI flows use Google Genkit with the Google AI plugin. Configure the Google AI credentials required by Genkit in your local environment before using AI-powered features. Do not commit API keys or other secrets to the repository.

## Contributing

Issues and pull requests are welcome. Please keep changes focused, explain the user-facing impact, and include verification steps for behavior changes.

## License

This project is distributed under the MIT License. See License.

## Author

Built by [Yehia Mohammed](https://github.com/yehia-official).