import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

});