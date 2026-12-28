import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { JourneyContactDialog } from "@/components/erpo-journey/JourneyContactDialog";
afterEach(cleanup);
describe("Journey contact stage", () => {
  it.each(["3.0", "4.0", "5.0"] as const)("prefills the currently open stage %s", (stage) => {
    render(<JourneyContactDialog stage={stage} />);
    fireEvent.click(screen.getByRole("button", { name: "Falar com um especialista" }));
    expect(within(screen.getByRole("dialog")).getByRole("combobox")).toHaveTextContent(stage);
  });
  it("keeps stage optional", () => {
    render(<JourneyContactDialog stage="4.0" />);
    fireEvent.click(screen.getByRole("button", { name: "Falar com um especialista" }));
    expect(within(screen.getByRole("dialog")).getByRole("combobox")).not.toHaveAttribute("aria-required", "true");
  });
});
