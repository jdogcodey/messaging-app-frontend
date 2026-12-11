import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import SignUpPage from './SignUpPage';

describe("SignUpPage", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllEnvs();
        localStorage.clear();
    });

    it(`Submits valid details, stores JWT, and navigates into the app`, async () => {
        const user = userEvent.setup();
        const onSignUpSuccess = vi.fn();

        const mockUser = {
            username: "johnsmith",
            email: "john@example.com",
            first_name: "John",
            last_name: "Smith",
            id: '123',
            avatar: null,
            statusMessage: null,
            theme: null,
        };

        // Mock a successful response when we fetch the backend
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                status: 201,
                json: async () => ({
                    success: true,
                    message: "Sign up successful",
                    data: {
                        token: "test-jwt-token",
                        user: mockUser,
                    },
                }),
            })
        );

        render(<SignUpPage onSignUpSuccess={onSignUpSuccess} />);

        await user.type(screen.getByLabelText(/First Name/i), mockUser.first_name)
        await user.type(screen.getByLabelText(/last name/i), mockUser.last_name)
        await user.type(screen.getByLabelText(/username/i), mockUser.username);
        await user.type(screen.getByLabelText(/^password/i), "StrongPass123!");
        await user.type(screen.getByLabelText(/confirm password/i), "StrongPass123!");
        await user.type(screen.getByLabelText(/email/i), mockUser.email)
        await user.click(screen.getByRole("button", { name: /sign up/i }));

        // Check we have received and stored the token
        await waitFor(() => {
            expect(localStorage.getItem("token")).toBe("test-jwt-token");
        });

        // Expect that clicking the signup button called fetch just once
        expect(globalThis.fetch).toHaveBeenCalledTimes(1);
        // Expect it to have called the onSignUpSuccess function which we will program later
        expect(onSignUpSuccess).toHaveBeenCalledWith({
            token: "test-jwt-token",
            user: mockUser,
        });
    })
    it(`Shows validation/error message on missing fields`, async () => {
        const user = userEvent.setup();
        const onSignUpSuccess = vi.fn();

        render(<SignUpPage onSubmit={onSignUpSuccess} />)

        await user.click(screen.getByRole('button', { name: /sign up/i }))

        expect(screen.getByText(/enter a first name/i)).toBeInTheDocument();
        expect(screen.getByText(/enter a last name/i)).toBeInTheDocument();
        expect(screen.getByText(/enter a username/i)).toBeInTheDocument();
        expect(screen.getByText(/enter an email address/i)).toBeInTheDocument();
        expect(screen.getByText(/enter a password/i)).toBeInTheDocument();
        expect(screen.getByText(/confirm your password/i)).toBeInTheDocument();

        expect(onSignUpSuccess).not.toHaveBeenCalled();
    })
    it(`Shows clear error when email or username already exists`, async() => {
        const user = userEvent.setup()
        const onSignUpSuccess = vi.fn();

        const mockUser = {
            username: "johnsmith",
            email: "john@example.com",
            first_name: "John",
            last_name: "Smith",
            id: '123',
            avatar: null,
            statusMessage: null,
            theme: null,
        };

        // Mock an unsuccessful response when we fetch the backend
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: false,
                status: 400,
                json: async () => ({
                    success: false,
                    message: 'Already have an account? Go to login'
                }),
            })
        );

        render(<SignUpPage onSubmit={onSignUpSuccess} />)

        await user.type(screen.getByLabelText(/First Name/i), mockUser.first_name)
        await user.type(screen.getByLabelText(/last name/i), mockUser.last_name)
        await user.type(screen.getByLabelText(/username/i), mockUser.username);
        await user.type(screen.getByLabelText(/^password/i), "StrongPass123!");
        await user.type(screen.getByLabelText(/confirm password/i), "StrongPass123!");
        await user.type(screen.getByLabelText(/email/i), mockUser.email)
        await user.click(screen.getByRole("button", { name: /sign up/i }));

        expect(screen.getByText(/Already have an account\? Go to login/i)).toBeInTheDocument()
        expect(onSignUpSuccess).not.toHaveBeenCalled()
    })
})