import { describe, expect, it } from "vitest";

import { PROJECTS } from "./projects-data";
import { portfolioChatTools } from "./tools";

const executeGetProjects = async (input: { name?: string }) => {
    const execute = portfolioChatTools.getProjects.execute;
    if (!execute) throw new Error("getProjects.execute is not defined");
    return execute(input, { toolCallId: "test-call", messages: [], context: {} });
};

describe("getProjects tool", () => {
    it("returns all projects when name is omitted or blank", async () => {
        expect(await executeGetProjects({})).toEqual({ projects: PROJECTS });
        expect(await executeGetProjects({ name: "   " })).toEqual({ projects: PROJECTS });
    });

    it("matches project names regardless of case, spacing, or punctuation", async () => {
        const studyBuddy = await executeGetProjects({ name: "Study Buddy" });
        expect(studyBuddy).toMatchObject({ projects: [{ id: "study-buddy" }] });

        const menuChecker = await executeGetProjects({ name: "menu-checker" });
        expect(menuChecker).toMatchObject({ projects: [{ id: "menu-checker" }] });

        const sipAndCrunch = await executeGetProjects({ name: "sip and crunch" });
        expect(sipAndCrunch).toMatchObject({ projects: [{ id: "sip-and-crunch" }] });
    });

    it("returns an empty array when no project matches", async () => {
        expect(await executeGetProjects({ name: "Nonexistent Project" })).toEqual({ projects: [] });
    });
});
