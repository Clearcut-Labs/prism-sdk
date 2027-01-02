import assert from "node:assert/strict";
import test from "node:test";
import { PrismClient } from "../dist/index.js";

test("normalizes trailing slashes in the base URL", () => {
  const client = new PrismClient({ baseUrl: "https://api.example.test///" });
  assert.equal(client.baseUrl, "https://api.example.test");
});

test("joins paths whether or not the caller includes a leading slash", () => {
  const client = new PrismClient({ baseUrl: "https://api.example.test/v1/" });
  assert.equal(client.getEndpoint("chat/completions"), "https://api.example.test/v1/chat/completions");
  assert.equal(client.getEndpoint("/models"), "https://api.example.test/v1/models");
});

test("preserves an optional API key without inventing one", () => {
  const withoutKey = new PrismClient({ baseUrl: "https://api.example.test" });
  const withKey = new PrismClient({ baseUrl: "https://api.example.test", apiKey: "test-key" });
  assert.equal(withoutKey.apiKey, undefined);
  assert.equal(withKey.apiKey, "test-key");
});
