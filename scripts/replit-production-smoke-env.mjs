export const stripPersonalP1Environment = (env) => {
  for (const key of Object.keys(env)) {
    if (key.startsWith("CASIMIR_PERSONAL_TOTP_") ||
        key.startsWith("CASIMIR_PERSONAL_MCP_DOMAIN_") ||
        key.startsWith("CASIMIR_PERSONAL_MCP_P1_") ||
        key.startsWith("CASIMIR_PERSONAL_MCP_VOICE_") ||
        key === "CASIMIR_DISCORD_PERSONAL_STREAM_CONTROL" ||
        key === "CASIMIR_DISCORD_PERSONAL_STREAM_PRIVATE_TEST_PROFILE_ID") {
      delete env[key];
    }
  }
};
