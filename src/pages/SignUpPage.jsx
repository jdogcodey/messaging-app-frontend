import { useState } from 'react';

export default function SignUpPage({ onSignUpSuccess }) {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState('')
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState('')

    const getFieldError = (field, values = {
        firstName,
        lastName,
        username,
        email,
        password,
        confirmPassword,
    }) => {
        if (field === 'firstName') {
            if (!values.firstName.trim()) return 'Enter a first name';
        }
        if (field === 'lastName') {
            if (!values.lastName.trim()) return 'Enter a last name';
        }
        if (field === 'username') {
            if (!values.username.trim()) return 'Enter a username';
        }
        if (field === 'email') {
            if (!values.email.trim()) return 'Enter an email address'
        }
        if (field === 'password') {
            if (!values.password.trim()) return 'Enter a password'
        }
        if (field === 'confirmPassword') {
            if (!values.confirmPassword.trim()) return 'Confirm your password'
        }
    }

    const validateAll = () => {
        const fields = [
            'firstName',
            'lastName',
            'username',
            'email',
            'password',
            'confirmPassword'
        ]
        const errorsList = {};
        for (const field of fields) {
            const message = getFieldError(field);
            if (message) {
                errorsList[field] = message;
            }
        }
        return errorsList;
    }

    const handleBlur = (field) => {
        const message = getFieldError(field);
        setErrors((prev) => ({ ...prev, [field]: message }));
    };


    async function handleSubmit(event) {
        event.preventDefault();

        const errorsList = validateAll();
        setErrors(errorsList);
        setFormError("");

        // Stop if client-side validation found any errors
        if (Object.keys(errorsList).length > 0) {
            return;
        }

        try {
            const response = await fetch("/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    username,
                    password,
                }),
            });

            const payload = await response.json();

            console.log(payload)

            if (!response.ok) {
                setFormError(payload.message || "Signup failed");
                return;
            }

            const { token, user } = payload.data;
            localStorage.setItem("token", token);
            onSignUpSuccess?.({ token, user });
        } catch {
            setFormError("Network error. Please try again.");
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div>
                <label htmlFor="firstName">First Name</label>
                <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    onBlur={() => handleBlur("firstName")}
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                />
                {errors.firstName && (
                    <p id="firstName-error" role="alert">
                        {errors.firstName}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="lastName">Last Name</label>
                <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    onBlur={() => handleBlur("lastName")}
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? "lastName-error" : undefined}
                />
                {errors.lastName && (
                    <p id="lastName-error" role="alert">
                        {errors.lastName}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="username">Username</label>
                <input
                    id="username"
                    name="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onBlur={() => handleBlur("username")}
                    aria-invalid={Boolean(errors.username)}
                    aria-describedby={errors.username ? "username-error" : undefined}
                />
                {errors.username && (
                    <p id="username-error" role="alert">
                        {errors.username}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                    <p id="email-error" role="alert">
                        {errors.email}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => {
                        handleBlur("password");
                        if (confirmPassword) {
                            handleBlur("confirmPassword");
                        }
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                />
                {errors.password && (
                    <p id="password-error" role="alert">
                        {errors.password}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={() => handleBlur("confirmPassword")}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                        errors.confirmPassword ? "confirmPassword-error" : undefined
                    }
                />
                {errors.confirmPassword && (
                    <p id="confirmPassword-error" role="alert">
                        {errors.confirmPassword}
                    </p>
                )}
            </div>

            <button type="submit">Sign Up</button>
            {formError && <p id='formSubmit-error' role='alert'>
                {formError}
                </p>}
        </form>
    );
}