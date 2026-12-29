import {useContext, useState} from "react";
import {AuthContext} from "@/context/AuthContext";

export default function LoginForm() {
    const {login} = useContext(AuthContext);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage(null);
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const username = formData.get("username") as string;
        const password = formData.get("password") as string;

        try {
            await login(username, password);
            window.location.href = "/";
        } catch (caughtError) {
            console.error("Login error:", caughtError);
            setErrorMessage(caughtError instanceof Error ? caughtError.message : "Unable to sign in right now.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} method="post" className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="login-username" className="field-label">
                    Username
                </label>
                <input
                    id="login-username"
                    type="text"
                    name="username"
                    autoComplete="username"
                    required
                    className="field-input"
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="login-password" className="field-label">
                    Password
                </label>
                <input
                    id="login-password"
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    required
                    className="field-input"
                />
            </div>

            {errorMessage ? (
                <p role="alert" className="text-sm text-danger-text">
                    {errorMessage}
                </p>
            ) : null}

            <button type="submit" disabled={isSubmitting} className="button-primary button-large mt-2 w-full">
                {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
        </form>
    );
}
