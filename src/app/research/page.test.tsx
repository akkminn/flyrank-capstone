import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ResearchPage from "@/app/research/page";
import { STUDIES } from "@/lib/research-data";

describe("Research page", () => {
    it("gives each study its own section, reachable from the page's study links", () => {
        render(<ResearchPage />);

        const studyLinks = within(screen.getByRole("navigation", { name: "Studies on this page" }));
        for (const study of STUDIES) {
            const section = screen.getByRole("region", { name: study.title });
            expect(section).toHaveAttribute("id", study.id);
            expect(studyLinks.getByRole("link", { name: new RegExp(study.shortTitle) })).toHaveAttribute(
                "href",
                `#${study.id}`
            );
        }
    });

    it("shows the selected crash model's 2026 test-year scores as a real table", () => {
        render(<ResearchPage />);

        const table = screen.getByRole("table", { name: /2026 test year, scored once/ });
        const recall = within(table).getByRole("row", { name: /Fatal recall/ });
        expect(recall).toHaveTextContent("0.660 (0.636–0.682)");
    });

    it("marks the significant predictor in words, not only by colour", () => {
        render(<ResearchPage />);

        const table = screen.getByRole("table", { name: /Multiple linear regression/ });
        const resume = within(table).getByRole("row", { name: /AI resume\/CV optimisation/ });
        expect(resume).toHaveTextContent("significant");
        expect(resume).toHaveTextContent(".020");
    });

    it("links each study to its paper, opening in a new tab safely", () => {
        render(<ResearchPage />);

        const paperFor = (shortTitle: string) =>
            within(screen.getByRole("list", { name: `Links for ${shortTitle}` })).getByRole("link", {
                name: "Paper (PDF)",
            });

        const crash = paperFor("Which Thai road crashes turn fatal?");
        expect(crash).toHaveAttribute("href", expect.stringContaining("Team_AHT_ICT324_Final_Paper.pdf"));
        expect(crash).toHaveAttribute("target", "_blank");
        expect(crash).toHaveAttribute("rel", "noopener noreferrer");

        expect(paperFor("Generative AI and job-search outcomes")).toHaveAttribute(
            "href",
            "/research/ai-job-search-outcomes-paper.pdf"
        );
    });

    it("describes every figure for screen readers", () => {
        render(<ResearchPage />);

        for (const figure of STUDIES.flatMap((study) => study.figures)) {
            expect(screen.getByRole("img", { name: figure.alt })).toBeInTheDocument();
        }
    });
});
