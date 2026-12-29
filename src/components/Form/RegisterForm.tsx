import {useContext, useState} from "react";
import {AuthContext} from "@/context/AuthContext";

export default function RegisterForm() {
    const {register} = useContext(AuthContext);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage(null);
        setSuccessMessage(null);
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const username = formData.get("username") as string;
        const password = formData.get("password") as string;
        const email = formData.get("email") as string;

        try {
            await register(username, password, email);
            event.currentTarget.reset();
            setSuccessMessage("Account created successfully. You can switch to Login now.");
        } catch (caughtError) {
            console.error("Register error:", caughtError);
            setErrorMessage(caughtError instanceof Error ? caughtError.message : "Unable to register right now.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} method="post" className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="register-username" className="field-label">
                    Username
                </label>
                <input
                    id="register-username"
                    type="text"
                    name="username"
                    autoComplete="username"
                    required
                    className="field-input"
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="register-email" className="field-label">
                    Email
                </label>
                <input
                    id="register-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    className="field-input"
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="register-password" className="field-label">
                    Password
                </label>
                <input
                    id="register-password"
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    required
                    className="field-input"
                />
            </div>

            {errorMessage ? (
                <p role="alert" className="text-sm text-danger-text">
                    {errorMessage}
                </p>
            ) : null}
            {successMessage ? (
                <p role="status" className="text-sm text-text-secondary">
                    {successMessage}
                </p>
            ) : null}

            <button type="submit" disabled={isSubmitting} className="button-primary button-large mt-2 w-full">
                {isSubmitting ? "Creating account..." : "Create account"}
            </button>
        </form>
    );
}
