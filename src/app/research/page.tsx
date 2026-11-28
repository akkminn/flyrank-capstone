import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import { FlaskConicalIcon } from "@hugeicons/core-free-icons";

import { PageContainer } from "@/components/page-container";
import { ResearchStudy } from "@/components/research/research-study";
import { STUDIES } from "@/lib/research-data";

export const metadata: Metadata = {
    title: "Research — Aung Ko Ko Minn",
    description:
        "Two team studies from Rangsit University: predicting which Thai road crashes turn fatal, and how generative-AI tools relate to students' job-search outcomes.",
};

export default function ResearchPage() {
    return (
        <PageContainer>
            <div className="mb-2 flex items-center gap-2 font-mono text-xs text-slate-400">
                <HugeiconsIcon icon={FlaskConicalIcon} size={14} aria-hidden="true" />
                Asking questions with data
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Research</h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-300">
                Two team studies from my degree at Rangsit University International
                College: one builds and stress-tests machine-learning models on
                national crash records, the other measures what generative-AI tools
                actually do for students looking for work. Each section has the
                question, the method, the results as the papers report them, and
                what they can&apos;t tell you.
            </p>

            <nav aria-label="Studies on this page" className="mt-8 grid gap-4 sm:grid-cols-2">
                {STUDIES.map((study) => (
                    <a
                        key={study.id}
                        href={`#${study.id}`}
                        className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-white/20 hover:bg-white/10"
                    >
                        <span className="block font-mono text-xs text-slate-400">
                            {study.course} · {study.year}
                        </span>
                        <span className="mt-1.5 block font-semibold text-white">{study.shortTitle}</span>
                        <span className="mt-1.5 block text-sm text-slate-300">
                            {study.stats[0].value} {study.stats[0].label}
                        </span>
                    </a>
                ))}
            </nav>

            <div className="mt-12 space-y-16">
                {STUDIES.map((study) => (
                    <ResearchStudy key={study.id} study={study} />
                ))}
            </div>
        </PageContainer>
    );
}
