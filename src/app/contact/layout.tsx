import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Contact",
    description: "Reach out to Aung Ko Ko Minn directly via email, GitHub, or LinkedIn.",
};

export default function ContactLayout({ children }: { children: ReactNode }) {
    return children;
}
