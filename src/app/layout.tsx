import type {Metadata} from "next";
import {Sora} from "next/font/google";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import AuthProvider from "@/provider/AuthProvider";
import "../styles/globals.css";

const sora = Sora({subsets: ["latin", "latin-ext"], variable: "--font-sora"});

export const metadata: Metadata = {
    title: "PostToP",
    description: "A Youtube music classifier and tracker for developers.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={sora.variable}>
            <body className="min-h-svh bg-background font-sans text-text antialiased">
                <AuthProvider>
                    <Navbar />
                    <main>{children}</main>
                    <Footer />
                </AuthProvider>
            </body>
        </html>
    );
}
