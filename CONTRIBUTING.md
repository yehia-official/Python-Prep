# Contributing

Thanks for helping improve Python Prep.

## Before opening a pull request

For a substantial feature or curriculum change, open an issue first so the intended learning experience can be discussed. For a focused bug fix, include reproduction steps and the expected result.

## Local development

Use Node.js 22 for the repository's documented CI workflow.

```bash
npm ci
npm run validate:curriculum
npm run typecheck
npm run build
npm run test:smoke
```

The smoke test checks the main, English, and Arabic routes. Run the application locally as well when changing user-facing behavior.

## Product and curriculum guidelines

- Preserve the Arabic and English learning experience, including correct RTL behavior on Arabic pages.
- Keep curriculum stage structure consistent across locales. Update curriculum validation when the data contract changes.
- Add or update tests when changing curriculum data, route behavior, or shared application logic.
- Keep examples beginner-friendly, technically accurate, and safe to run.
- The current AI-assisted output feedback predicts likely results; it is not a sandbox that executes arbitrary Python code. Keep documentation and UI wording clear about that distinction.
- Never commit Firebase credentials, API keys, private user records, or production environment files.

## Pull request checklist

- [ ] The change and user impact are described.
- [ ] Curriculum validation, typecheck, build, and smoke test pass.
- [ ] Arabic and English behavior has been reviewed where relevant.
- [ ] Documentation or curriculum references are updated.
- [ ] No secrets or private user data are included.
