import { describe, it, vi, beforeEach, expect } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routerElements } from "../routes";
import { render, screen } from "@testing-library/react";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    localStorage.clear();
  });

  it('Redirects or blocks protected views when unauthenticated', () => {
    // Avoiding accidentally testing any other parts of our router by heading straight for /messages
        const router = createMemoryRouter(routerElements, {
      initialEntries: ['/messages']
    })

    render(<RouterProvider router={router} />)

    // We want to be redirected to login - so testing for that
    expect(screen.getByRole('button', {name: /log in/i})).toBeInTheDocument();
    // Ensuring that we havent received some of the messages page - test may need to be altered if we dont include this as a heading on the page or if login page has this in a heading somewhere
    expect(screen.queryByRole('heading', {name: /messages/i})).not.toBeInTheDocument();
  })
  it('Clears session and prompts re-login if API responds with 401 (expired/invalid JWT)', async () => {
    // Heading straight to the /messages route
    const router = createMemoryRouter(routerElements, {
      initialEntries: ['/messages']
    })

    // Setting a token in localStorage - doesnt matter what it is
    localStorage.setItem('token', 'expired-or-invalid-token')

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({
    success: false,
    message: 'Not logged in',
    errors: null,
  })
    })

    render (<RouterProvider router={router} />)

    // We want to be redirected to login - so testing for that
    expect(await screen.findByRole('button', {name: /log in/i})).toBeInTheDocument();
    // Test that we cleared the 'stale' token from memory
    expect(localStorage.getItem('token')).toBeNull()
    // Ensuring that we havent received some of the messages page - test may need to be altered if we dont include this as a heading on the page or if login page has this in a heading somewhere
    expect(screen.queryByRole('heading', { name: /messages/i })).not.toBeInTheDocument();
  })
});