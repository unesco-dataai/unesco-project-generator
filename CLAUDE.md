# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based web application that generates professional project agreements between UNESCO sectors and the Data & AI Services (DBS) team. It offers two project types, selected from a dropdown at the top of the page:

1. **Standard project** (default): formal proposals for innovative AI and data projects that require funding beyond UNESCO's regular IT budget.
2. **Open Learning project**: annual platform access agreements for the UNESCO OpenLearning platform (openlearning.unesco.org). This was previously the separate `unesco-project-generator-open-learning` repo and is now merged here.

**Live URL**: https://unesco-dataai.github.io/unesco-project-generator

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests in watch mode
npm test

# Deploy to GitHub Pages
npm run deploy
```

## Architecture

### Component Layout

[src/App.js](src/App.js) is a thin shell: it renders the project-type dropdown (`no-print`, so it never appears in the PDF) and mounts one of two self-contained generator components, keyed by project type so switching starts a fresh form:

- [src/StandardProjectGenerator.js](src/StandardProjectGenerator.js) - the Standard project generator (proposal code `DBS/DAI/<year>/<id>`)
- [src/OpenLearningGenerator.js](src/OpenLearningGenerator.js) - the Open Learning generator (proposal code `DBS/OLP/<year>/<id>`). Its description, risks/assumptions and intersectoral linkage are hardcoded constants at the top of the file, not form fields.

The two generators deliberately share no state or helpers; each keeps its own sector list, validation and budget tables. The application has **no routing** and each generator operates as a two-state form:

1. **Form State** (`showForm: true`): Interactive form for collecting project details
2. **Generated Proposal State** (`showForm: false`): Read-only formatted document ready for print/PDF

Each generator's state is managed via a single `formData` object using React's `useState` hook.

All currency values are formatted with `toLocaleString('en-US')` (explicit locale), matching the `en-US` date formatting. Do not drop the locale argument: the output must not depend on the user's browser locale, and the tests assert `$7,000`-style output on machines whose default locale is French.

### Styling Architecture

- **Tailwind CSS**: Loaded via CDN in [public/index.html](public/index.html:28)
- **Inline Styling**: All Tailwind classes are applied directly in JSX (no separate CSS files for components)
- **Print Styles**: Custom print CSS in [public/index.html](public/index.html:29-43) with `.no-print` class to hide UI elements when printing/saving as PDF

### Key Features

**Dynamic Document Title**: The app uses `useEffect` to update `document.title` based on project name, which determines the default filename when users save the proposal as PDF (format: "ProjectName - UNESCO Data AI Project Agreement").

**Budget Calculator**: Costs are computed **per section**, inline in the proposal tables — there is no global total. Building: `buildingCosts - buildRegularSupport`. Running: `runningCosts - runRegularSupport`. Both regular-support fields default to `'1500'`. There is deliberately no aggregate `totalCost` — an old one existed and referenced a `formData.regularSupport` field that no longer exists; don't reintroduce it.

**Form Validation**: The generate button is disabled until all required fields are filled. Note `transactionId` must be **exactly 3 characters** in both generators.

## Important Business Logic

### Budget Structure (Standard project)

The Standard generator distinguishes between three types of costs:
1. **Building Costs**: One-time development costs
2. **Running Costs**: Annual operational costs
3. **Regular Support**: Standard DBS support (default: $1,500), entered **separately** for building and running - covered by DBS regular budget

Sectors fund each line net of its own regular support.

### Budget Structure (Open Learning project)

Two gross amounts with no regular-support deduction: an optional one-time **Onboarding / Setup Cost** (table only shown when > 0) and a required **Annual Access Fee** for the period covered (from/to dates). A request type radio (New Access vs Run Renewal) is shown on the document.

### Timeline Requirements

The generated proposal includes a prominent reminder that sectors must provide budget codes **at least 1 week before** the desired project start date to meet delivery deadlines.

### PDF Generation

Users generate PDFs using the browser's native print dialog (Ctrl+P / Cmd+P). The `.no-print` class hides the "Edit Information" button and print instructions when printing.

### Sector Options

Hardcoded as `<option>` elements in each generator. The two lists differ on purpose: the Standard generator uses short names (default `Education`), the Open Learning generator uses full names with acronyms (default `Education Sector (ED)`). Edit them in the respective generator file.

## Deployment

The application is deployed to GitHub Pages. The `homepage` field in [package.json](package.json:5) is set to `https://unesco-dataai.github.io/unesco-project-generator`.

**Deployment is manual only** (no CI): `npm run deploy`. `predeploy` builds with `GENERATE_SOURCEMAP=false`, then runs [scripts/encrypt-build.js](scripts/encrypt-build.js), which inlines `static/js/main.*.js` into `build/index.html`, deletes the inlined bundles + `asset-manifest.json`, and encrypts `index.html` in place with StatiCrypt. Password comes from `STATICRYPT_PASSWORD` (env or `.env`); the script fails closed if it's missing or under 14 chars, and deletes `index.html` if StatiCrypt did not encrypt it. Replacements use functions, not strings — the minified bundle contains `$$`/`$&`. Anything left in `build/static` besides `*.LICENSE.txt` aborts the deploy. `.staticrypt.json` (salt) is committed on purpose. If CRA's output format changes (e.g. CSS files, extra chunks), check the script still leaves no plaintext bundle in `build/`.

## Testing

React Testing Library + Jest, config in [src/setupTests.js](src/setupTests.js).

[src/App.test.js](src/App.test.js) covers form render, the Generate-button enable/disable rule, the 3-character `transactionId` rule, the per-section regular-support subtraction, the project-type dropdown switch, and an Open Learning end-to-end generation. Form labels inside the generators are **not** associated with inputs (no `htmlFor`/`id`), so query by placeholder text, not `getByLabelText`. The only labelled control is the project-type dropdown (`getByLabelText('Project type:')`).

Run once (non-watch): `CI=true npm test`

## Contact Information

**Team**: UNESCO Data & AI Services Team (DBS)
**Email**: data-ai@unesco.org
