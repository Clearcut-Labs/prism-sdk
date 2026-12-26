# Prism SDK

**A small TypeScript helper for joining Prism endpoint URLs.** The current `v0.1.0` implementation normalizes a base URL and joins a path. It does not make HTTP requests or validate responses.

[Usage example](#usage-example) · [Quick start](#quick-start) · [Source](src/index.ts) · [Prism AI](https://github.com/prismai-labs/Prism-Ai) · [Prism Docs](https://github.com/prismai-labs/prism-docs)

## Usage example

After building locally, import from `dist/index.js`:

~~~ts
import { PrismClient } from "./dist/index.js";

const client = new PrismClient({
  baseUrl: "https://api.example.com/",
});

console.log(client.getEndpoint("/v1/health"));
// https://api.example.com/v1/health
~~~

The optional `apiKey` field is stored on the client object. The helper does not send requests or attach it to them.

## Quick start

Requires Node.js 22+ and npm.

~~~bash
git clone https://github.com/prismai-labs/prism-sdk.git
cd prism-sdk
npm install
npm run lint
npm test
npm run build
~~~

## Project layout

| Path | Purpose |
| --- | --- |
| [src/index.ts](src/index.ts) | URL helper and options type |
| [tsconfig.json](tsconfig.json) | TypeScript compiler settings |
| [package.json](package.json) | Package metadata and scripts |
| [LICENSE](LICENSE) | MIT license |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and include a base URL, path and expected result when proposing a behavior change.

Released under the [MIT License](LICENSE).
