import { Page } from "@playwright/test";

/**
 * Navigate to a protected page with mocked Firebase authentication.
 * Intercepts the layout chunk to replace onAuthStateChanged with a mock
 * that immediately provides a fake user.
 */
export async function gotoAuthenticated(page: Page, path: string) {
  // Set mock user on window before page loads
  await page.addInitScript(() => {
    (window as any).__FIREBASE_AUTH_MOCK_USER__ = {
      uid: "test-user-123",
      email: "test@example.com",
      displayName: "Test User",
      emailVerified: true,
      photoURL: null,
      phoneNumber: null,
      isAnonymous: false,
      metadata: { creationTime: "2026-01-01", lastSignInTime: "2026-03-31" },
      providerData: [],
      refreshToken: "",
      tenantId: null,
      delete: async () => {},
      getIdToken: async () => "mock-token",
      getIdTokenResult: async () => ({
        token: "mock-token",
        claims: {},
        expirationTime: "",
        issuedAtTime: "",
        authTime: "",
        signInProvider: "password",
        signInSecondFactor: null,
      }),
      reload: async () => {},
      toJSON: () => ({ uid: "test-user-123", email: "test@example.com" }),
    };
  });

  // Intercept ALL JS chunks that might contain the firebase/auth provider code
  await page.route("**/_next/static/**/*.js", async (route) => {
    const url = route.request().url();

    // Only modify the layout chunk which contains auth provider + firebase
    if (!url.includes("/chunks/app/layout")) {
      await route.continue();
      return;
    }

    const response = await route.fetch();
    let body = await response.text();

    // Replace the onAuthChange function to use our mock user
    body = body.replace(
      /function onAuthChange\(callback\)\s*\{[^}]*onAuthStateChanged[^}]*\}/,
      `function onAuthChange(callback) { setTimeout(function(){ callback(window.__FIREBASE_AUTH_MOCK_USER__ || null); }, 10); return function(){}; }`
    );

    await route.fulfill({
      response,
      body,
      headers: {
        ...Object.fromEntries(
          Object.entries(response.headers()).filter(
            ([key]) => key.toLowerCase() !== "content-length"
          )
        ),
      },
    });
  });

  await page.goto(path, { waitUntil: "networkidle" });

  // Wait for mock auth to settle and page to render
  await page.waitForTimeout(800);

  // Verify we didn't get redirected to /auth
  const currentUrl = page.url();
  if (currentUrl.includes("/auth")) {
    // Retry navigation — the mock might not have been ready
    await page.goto(path, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
  }
}
