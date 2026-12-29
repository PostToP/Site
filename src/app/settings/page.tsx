"use client";

import {useRouter} from "next/navigation";
import {type FormEvent, useContext, useEffect, useState} from "react";
import Card from "@/components/Card/Card";
import DeleteAccountModal from "@/components/Modal/DeleteAccountModal";
import {AuthContext} from "@/context/AuthContext";
import UserBackend, {type UserProfile, type UserUpdatePayload} from "@/utils/Backend/UserBackend";
import BadgeSection from "./BadgeSection";

type FormState = {
    email: string;
    displayName: string;
    handle: string;
    currentPassword: string;
    newPassword: string;
};

const SECONDS_PER_HOUR = 3600;

const emptyForm: FormState = {
    email: "",
    displayName: "",
    handle: "",
    currentPassword: "",
    newPassword: "",
};

export default function SettingsPage() {
    const {user, loading, setUser} = useContext(AuthContext);
    const router = useRouter();

    const [form, setForm] = useState<FormState>(emptyForm);
    const [initialHandle, setInitialHandle] = useState<string | null>(null);
    const [profileLoading, setProfileLoading] = useState(true);
    const [status, setStatus] = useState<"idle" | "saving" | "error" | "success">("idle");
    const [error, setError] = useState<string | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [listenedHours, setListenedHours] = useState<number | null>(null);

    useEffect(() => {
        if (!loading && !user) {
            router.replace("/auth");
        }
    }, [loading, user, router]);

    useEffect(() => {
        async function loadProfile() {
            if (!user) return;
            setProfileLoading(true);
            const res = await UserBackend.getUserInfo(user.handle);
            if (res.ok) {
                const data: UserProfile = res.data;
                setForm(prev => ({
                    ...prev,
                    handle: data.handle ?? user.handle,
                    displayName: data.displayName ?? data.display_name ?? data.username ?? prev.displayName,
                    email: data.email ?? data.mail ?? "",
                }));
                setInitialHandle(data.handle ?? user.handle);
            } else {
                setError(res.error);
            }
            setProfileLoading(false);
        }

        async function loadListenedHours() {
            if (!user) return;
            const statsResponse = await UserBackend.getUserStats(user.handle);
            if (!statsResponse.ok) {
                console.error("Failed to fetch listening time:", statsResponse.error);
                return;
            }
            setListenedHours(Math.round(statsResponse.data.total_listens / SECONDS_PER_HOUR));
        }

        loadProfile();
        loadListenedHours();
    }, [user]);

    const handleChange = (field: keyof FormState, value: string) => {
        setForm(prev => ({...prev, [field]: value}));
    };

    const handleDeleteAccount = () => {
        UserBackend.deleteUserAccount(user!.handle).then(res => {
            if (res.ok) {
                setUser(null);
                router.replace("/auth");
            } else {
                setError(res.error);
            }
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!user) return;

        if (form.newPassword && !form.currentPassword) {
            setError("Enter your current password to set a new one.");
            setStatus("error");
            return;
        }

        const payload: UserUpdatePayload = {
            email: form.email.trim() || undefined,
            displayName: form.displayName.trim() || undefined,
            handle: form.handle.trim() || undefined,
            currentPassword: form.newPassword ? form.currentPassword || undefined : undefined,
            newPassword: form.newPassword || undefined,
        };

        setStatus("saving");
        setError(null);

        const res = await UserBackend.updateUserInfo(user.handle, payload);

        if (!res.ok) {
            setStatus("error");
            setError(res.error);
            return;
        }

        if (payload.handle && payload.handle !== user.handle) {
            setUser({...user, handle: payload.handle});
            setInitialHandle(payload.handle);
        }

        setStatus("success");
        setForm(prev => ({...prev, currentPassword: "", newPassword: ""}));
    };

    if (!user && !loading) {
        return null;
    }

    return (
        <div className="page-column pt-2">
            <div className="mb-7 flex flex-col gap-1.5">
                <h1 className="text-[40px] leading-tight font-semibold tracking-[-0.04em]">Settings</h1>
                <p className="text-text-secondary">Update your account details and password.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <Card className="flex flex-col gap-4 px-[22px]">
                    <div>
                        <h2 className="text-[15px] font-semibold">Account</h2>
                        <p className="text-[13px] text-text-secondary">Public profile details visible to others.</p>
                    </div>

                    {profileLoading ? (
                        <p className="text-text-secondary">Loading your profile...</p>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <label className="field-label flex flex-col gap-1.5">
                                Display name
                                <input
                                    type="text"
                                    value={form.displayName}
                                    onChange={event => handleChange("displayName", event.target.value)}
                                    className="field-input"
                                />
                            </label>

                            <label className="field-label flex flex-col gap-1.5">
                                Handle
                                <input
                                    type="text"
                                    value={form.handle}
                                    onChange={event => handleChange("handle", event.target.value)}
                                    className="field-input"
                                />
                                {initialHandle && form.handle !== initialHandle && (
                                    <span className="field-hint font-normal">
                                        Changing your handle will also update your profile URL.
                                    </span>
                                )}
                            </label>

                            <label className="field-label flex flex-col gap-1.5 md:col-span-2">
                                Email
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={event => handleChange("email", event.target.value)}
                                    className="field-input"
                                />
                            </label>
                        </div>
                    )}
                </Card>

                <Card className="flex flex-col gap-4 px-[22px]">
                    <div>
                        <h2 className="text-[15px] font-semibold">Password</h2>
                        <p className="text-[13px] text-text-secondary">Update only if you want a new password.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <label className="field-label flex flex-col gap-1.5">
                            Current password
                            <input
                                type="password"
                                value={form.currentPassword}
                                onChange={event => handleChange("currentPassword", event.target.value)}
                                className="field-input"
                                autoComplete="current-password"
                            />
                        </label>

                        <label className="field-label flex flex-col gap-1.5">
                            New password
                            <input
                                type="password"
                                value={form.newPassword}
                                onChange={event => handleChange("newPassword", event.target.value)}
                                className="field-input"
                                autoComplete="new-password"
                            />
                        </label>
                    </div>

                    <p className="field-hint">We only change your password when both fields are filled in.</p>
                </Card>

                {error && (
                    <p role="alert" className="text-sm text-danger-text">
                        {error}
                    </p>
                )}
                {status === "success" && (
                    <p role="status" className="text-sm text-text-secondary">
                        Settings updated.
                    </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button type="submit" disabled={status === "saving" || profileLoading} className="button-primary">
                        {status === "saving" ? "Saving..." : "Save changes"}
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setForm(emptyForm);
                            setStatus("idle");
                            setError(null);
                        }}
                        disabled={status === "saving" || profileLoading}
                        className="button-secondary">
                        Reset
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsDeleteModalOpen(true)}
                        className="button-secondary ml-auto text-danger-text">
                        Delete account
                    </button>
                    {status === "saving" && <span className="text-sm text-text-secondary">Updating your profile…</span>}
                </div>
            </form>

            {user && <BadgeSection handle={user.handle} username={user.username} />}

            {user && (
                <DeleteAccountModal
                    isOpen={isDeleteModalOpen}
                    handle={user.handle}
                    listenedHours={listenedHours}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleDeleteAccount}
                />
            )}
        </div>
    );
}
