<h1 align="center">Prism SDK</h1>

<p align="center">
  <strong>Lightweight TypeScript helper for normalizing and joining Prism AI endpoint URLs.</strong><br>
  Part of <a href="https://github.com/clearcut-labs">Clearcut Labs</a>
</p>

<p align="center">
  <a href="#quick-start"><img src="https://img.shields.io/badge/Version-v0.1.0-7c3aed?style=flat-square" alt="v0.1.0"></a>
  <a href="src/index.ts"><img src="https://img.shields.io/badge/Language-TypeScript-0284c7?style=flat-square&logo=typescript" alt="TypeScript"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-10b981?style=flat-square" alt="MIT License"></a>
</p>

<p align="center">
  <a href="#usage-example">Usage</a> •
  <a href="#quick-start">Quickstart</a> •
  <a href="#project-layout">Layout</a> •
  <a href="https://github.com/clearcut-labs/Prism-Ai">Prism AI</a> •
  <a href="https://github.com/clearcut-labs/prism-docs">Docs Hub</a>
</p>

---

## Usage Example

The current `v0.1.0` implementation normalizes a base URL and joins a path. It does **not** make HTTP requests or validate responses.

```ts
import { PrismClient } from "./dist/index.js";

const client = new PrismClient({
  baseUrl: "https://api.example.com/",
});

console.log(client.getEndpoint("/v1/health"));
// https://api.example.com/v1/health
```

> The optional `apiKey` field is stored on the client object; this helper does not send requests or attach headers.

---

## Quick Start

Requires **Node.js 22+** and `npm`.

```bash
git clone https://github.com/clearcut-labs/prism-sdk.git
cd prism-sdk
npm install
npm run lint
npm test
npm run build
```

---

## Project Layout

<details open>
  <summary><strong>Repository Structure & Contributing</strong></summary>

| Path | Purpose |
| --- | --- |
| [src/index.ts](src/index.ts) | URL helper and options type |
| [tsconfig.json](tsconfig.json) | TypeScript compiler settings |
| [package.json](package.json) | Package metadata and scripts |
| [LICENSE](LICENSE) | MIT license |

Read [CONTRIBUTING.md](CONTRIBUTING.md) and include a base URL, path, and expected result when proposing a behavior change.

</details>

---

<p align="center">
  <sub>Maintained by <a href="https://github.com/clearcut-labs">Clearcut Labs</a> · Released under the <a href="LICENSE">MIT License</a></sub>
</p>
