import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const workflow = readFileSync(
  resolve(process.cwd(), ".github/workflows/cd.yml"),
  "utf8",
);

describe("first-publication release boundary", () => {
  it("permanently retires the explicit bootstrap and retains only OIDC", () => {
    for (const retired of [
      "bootstrap_first_publish", 'PACKAGE_VERSION}" != "0.1.0"',
      'npm view "${PACKAGE_NAME}" name', "secrets.NPM_BOOTSTRAP_TOKEN",
      "trap cleanup EXIT", "--ignore-scripts --userconfig",
    ]) expect(workflow).not.toContain(retired);
    expect(workflow).toContain("Publish package through npm OIDC");
    expect(workflow).toContain("ACTIONS_ID_TOKEN_REQUEST_URL");
    expect(workflow).toContain("ACTIONS_ID_TOKEN_REQUEST_TOKEN");
    expect(workflow).toContain("NPM_CONFIG_USERCONFIG");
    expect(workflow).toContain("NPM_CONFIG_GLOBALCONFIG");
    expect(workflow).not.toMatch(/NODE_AUTH_TOKEN|\bNPM_TOKEN\b|NPM_BOOTSTRAP/u);
  });
});
