import { expect, it } from "vitest";
import { person, projects, sections } from "../src/data/portfolio";
it("exposes both supplied professional profiles", () => {
  expect([person.github, person.linkedin]).toEqual([
    "https://github.com/nguonhour",
    "https://www.linkedin.com/in/heng-nguonhour/",
  ]);
});
it("keeps project statuses and navigation distinct", () => {
  expect(new Set(sections).size).toBe(7);
  expect(projects.map((p) => p.status)).toEqual([
    "In progress",
    "Past project",
  ]);
});
