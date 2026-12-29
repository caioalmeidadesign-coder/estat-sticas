import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { IntegrationNetwork } from "@/components/erpo-integrations/IntegrationNetwork";

afterEach(cleanup);
describe("integration interactions", () => {
  it("highlights the matching connection on pointer enter and clears on leave", () => {
    render(<IntegrationNetwork />);
    const node = screen.getByRole("button", { name: "Sistemas ERP" });
    fireEvent.pointerEnter(node);
    expect(screen.getByTestId("connection-erp")).toHaveAttribute("data-active", "true");
    expect(screen.getByText("Informações administrativas próximas da gestão da frota.")).toHaveAttribute("data-active", "true");
    fireEvent.pointerLeave(node);
    expect(screen.getByTestId("connection-erp")).toHaveAttribute("data-active", "false");
  });
  it("keeps keyboard focus active when the pointer leaves and clears on blur", () => {
    render(<IntegrationNetwork />);
    const node = screen.getByRole("button", { name: "Sistemas de RH" });
    fireEvent.focus(node);
    fireEvent.pointerLeave(node);
    expect(node).toHaveAttribute("data-active", "true");
    expect(screen.getByTestId("connection-hr")).toHaveAttribute("data-active", "true");
    fireEvent.blur(node);
    expect(node).toHaveAttribute("data-active", "false");
  });
});