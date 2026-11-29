import Image from "next/image";
import type { ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
    Alert02Icon,
    ArrowUpRight01Icon,
    Calendar01Icon,
    Car01Icon,
    ChartLineData01Icon,
    FlaskConicalIcon,
    HelpCircleIcon,
    Idea01Icon,
    JobSearchIcon,
    WorkflowSquare03Icon,
} from "@hugeicons/core-free-icons";

import { ResultsTable } from "@/components/research/results-table";
import { buttonVariants } from "@/components/ui/button";
import type { Study, StudyFigure } from "@/lib/research-data";

const OWNER = "Aung Ko Ko Minn";

const STUDY_ICONS: Record<string, IconSvgElement> = {
    "road-crash-severity": Car01Icon,
    "ai-job-search": JobSearchIcon,
};

// Same building blocks as the rest of the site: an Experience-style header
// card (icon tile, title, date) followed by About-style cards, each with a
// mono label and icon.
export function ResearchStudy({ study }: { study: Study }) {
    const headingId = `${study.id}-title`;

    return (
        <section id={study.id} aria-labelledby={headingId} className="scroll-mt-24 space-y-6">
            <StudyHeader study={study} headingId={headingId} />

            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {study.stats.map((stat) => (
                    // dt comes first for screen readers; flex-col-reverse shows the value on top.
                    <div
                        key={stat.label}
                        className="flex flex-col-reverse gap-1 rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                        <dt className="text-xs text-slate-400">{stat.label}</dt>
                        <dd className="font-mono text-xl text-white">{stat.value}</dd>
                    </div>
                ))}
            </dl>

            <StudyCard icon={HelpCircleIcon} title="Research question">
                <p className="text-slate-300">{study.question}</p>
            </StudyCard>

            <StudyCard icon={WorkflowSquare03Icon} title="Method">
                <BulletList items={study.method} />
            </StudyCard>

            <div>
                <PartLabel icon={ChartLineData01Icon} title="Results" />
                <div className="space-y-6">
                    {study.tables.map((table) => (
                        <ResultsTable key={table.caption} table={table} />
                    ))}
                    {study.figures.map((figure) => (
                        <PaperFigure key={figure.src} figure={figure} />
                    ))}
                </div>
            </div>

            <StudyCard icon={Idea01Icon} title="What we found">
                <BulletList items={study.findings} />
            </StudyCard>

            <StudyCard icon={Alert02Icon} title="Limitations">
                <BulletList items={study.limitations} />
            </StudyCard>
        </section>
    );
}

function StudyHeader({ study, headingId }: { study: Study; headingId: string }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                        <HugeiconsIcon icon={STUDY_ICONS[study.id] ?? FlaskConicalIcon} size={16} aria-hidden="true" />
                    </div>
                    <div>
                        <h2 id={headingId} className="max-w-2xl text-lg font-semibold text-white">
                            {study.title}
                        </h2>
                        <p className="mt-1 font-mono text-xs text-slate-400">{study.course}</p>
                    </div>
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <HugeiconsIcon icon={Calendar01Icon} size={12} aria-hidden="true" />
                    {study.year}
                </span>
            </div>

            <p className="mt-4 text-sm text-slate-300">
                {study.authors.map((author, index) => (
                    <span key={author}>
                        {index > 0 && ", "}
                        {author === OWNER ? <strong className="font-semibold text-white">{author}</strong> : author}
                    </span>
                ))}
            </p>
            <p className="mt-1 text-sm text-slate-400">{study.role}</p>

            <p className="mt-4 text-slate-300">{study.summary}</p>

            {study.links.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Links for ${study.shortTitle}`}>
                    {study.links.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({ variant: "outline", size: "sm" })}
                            >
                                {link.label}
                                <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function PartLabel({ icon, title }: { icon: IconSvgElement; title: string }) {
    return (
        <h3 className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-400">
            <HugeiconsIcon icon={icon} size={14} aria-hidden="true" />
            {title}
        </h3>
    );
}

function StudyCard({ icon, title, children }: { icon: IconSvgElement; title: string; children: ReactNode }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <PartLabel icon={icon} title={title} />
            {children}
        </div>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}

// The paper's own figures, recoloured offline for the dark theme (lightness
// inverted with hue kept, background made transparent).
function PaperFigure({ figure }: { figure: StudyFigure }) {
    return (
        <figure className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <Image
                src={figure.src}
                width={figure.width}
                height={figure.height}
                alt={figure.alt}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="mx-auto h-auto w-full max-w-2xl"
            />
            <figcaption className="mt-4 text-sm text-slate-400">{figure.caption}</figcaption>
        </figure>
    );
}
