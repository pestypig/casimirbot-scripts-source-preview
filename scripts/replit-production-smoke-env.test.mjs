import assert from "node:assert/strict";
import test from "node:test";

import { stripPersonalP1Environment } from "./replit-production-smoke-env.mjs";

test("production smoke isolates account grants and owner-only Discord rollout", () => {
  const env = {
    CASIMIR_PERSONAL_TOTP_FACTOR_KEY_B64: "factor",
    CASIMIR_PERSONAL_MCP_DOMAIN_SIGNING_KEY_PKCS8_B64: "signer",
    CASIMIR_PERSONAL_MCP_P1_ENABLED: "1",
    CASIMIR_PERSONAL_MCP_VOICE_CONTROL: "1",
    CASIMIR_PERSONAL_MCP_VOICE_PRIVATE_TEST_PROFILE_ID: "auth0:test",
    CASIMIR_DISCORD_PERSONAL_STREAM_CONTROL: "1",
    CASIMIR_DISCORD_PERSONAL_STREAM_PRIVATE_TEST_PROFILE_ID: "auth0:test",
    CASIMIR_PUBLIC_BASE_URL: "https://casimirbot.com",
  };

  stripPersonalP1Environment(env);

  assert.deepEqual(env, { CASIMIR_PUBLIC_BASE_URL: "https://casimirbot.com" });
});
