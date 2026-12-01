---
paths:
  - "src/data/**/*"
  - "public/portfolio/**/*"
---

# Data Integrity & Git Branch Rules

1. **Branch Isolation:** Never push or merge directly into `main` without explicit user sign-off (`main` serves the live Vercel site).
2. **CV Accuracy & SMA Exclusion:** Only university education (**Universitas Sebelas Maret — S1 Computer Science / Informatics, GPA 3.40/4.00**) may appear in Formal Education. Never re-add high school records.
3. **Structured Assets:** All portfolio images must live in `public/portfolio/` and be referenced via root-relative paths (`/portfolio/...`) inside `src/data/portfolioData.ts`.
