import React from "react";
import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { filterProjects, projects } from "../app/data";
import { Button } from "../components/button";
it("filters on category and technology", () => {
  expect(filterProjects("Data", " mysql ")[0].slug).toBe("warehouse");
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
});
it("keeps the action accessible", () => {
  render(<Button>Send</Button>);
  expect(screen.getByRole("button").textContent).toBe("Send");
});
