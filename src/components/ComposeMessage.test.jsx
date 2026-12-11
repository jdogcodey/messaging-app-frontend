import { describe, it, vi, beforeEach, expect } from "vitest";
import { ComposeMessage } from "./ComposeMessage";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("ComposeMessage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    localStorage.clear();
  })

  it('Updates input value/state as the user types', async() => {
    const user = userEvent.setup();

    render(<ComposeMessage />)
    const input = screen.getByLabelText(/New Message:/i)
    await user.type(input, "Testing new message");
    expect(input).toHaveValue("Testing new message");
  })
})