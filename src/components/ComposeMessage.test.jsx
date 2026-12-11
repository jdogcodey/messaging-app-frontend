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
  it('Calls the passed-in submit handler with the message content when submitted', async() => {
    const user = userEvent.setup();
    const onSubmitHandler = vi.fn()
    const ourMessage = 'Testing new message'

    render(<ComposeMessage onSubmitHandler={onSubmitHandler}/>)
    const input = screen.getByLabelText(/New Message:/i)
    await user.type(input, ourMessage);
    await user.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(onSubmitHandler).toHaveBeenCalledWith({ message: ourMessage })
  })
  it('Prevents submission or shows validation error on empty input without calling the submit', async() => {
    const user = userEvent.setup();
    const onSubmitHandler = vi.fn();

    render(<ComposeMessage onSubmitHandler={onSubmitHandler}/>)
    await user.click(screen.getByRole('button', { name: /Send Message/i}));
    expect(onSubmitHandler).not.toHaveBeenCalled();
    expect(screen.queryByText(/Can't send empty message/i)).toBeInTheDocument()
  })
  it('Prevents submission or shows validation error on whitespace-only input without calling the submit', async() => {
    const user = userEvent.setup();
    const onSubmitHandler = vi.fn();
    const ourMessage = '   ';

    render(<ComposeMessage onSubmitHandler={onSubmitHandler}/>)
    const input = screen.getByLabelText(/New Message:/i)
    await user.type(input, ourMessage);
    await user.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(onSubmitHandler).not.toHaveBeenCalled();
    expect(screen.queryByText(/Can't send empty message/i)).toBeInTheDocument()
  })
})