import { describe, it, vi, beforeEach } from "vitest";
import { createMemoryRouter } from "react-router-dom";
import { routerElements } from "../routes";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('Redirects or blocks protected views when unauthenticated', () => {

  })
//   it('Clears session and prompts re-login if API responds with 401 (expired/invalid JWT)')
});