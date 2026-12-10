import { describe, it, vi, beforeEach, expect } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routerElements } from "../routes";
import { render, screen } from "@testing-library/react";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('Redirects or blocks protected views when unauthenticated', () => {
        const router = createMemoryRouter(routerElements, {
      initialEntries: ['/messages']
    })

    render(<RouterProvider router={router} />)

    // We want to be redirected to login - so testing for that
    expect(screen.getByRole('button', {name: /log in/i})).toBeInTheDocument();
    // Ensuring that we havent received some of the messages page - test may need to be altered if we dont include this as a heading on the page or if login page has this in a heading somewhere
    expect(screen.queryByRole('heading', {name: /messages/i})).not.toBeInTheDocument();
  })
//   it('Clears session and prompts re-login if API responds with 401 (expired/invalid JWT)')
});