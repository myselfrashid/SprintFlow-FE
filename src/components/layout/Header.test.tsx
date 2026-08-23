import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Header from "./Header";

describe("Header", () => {
  it("opens the navigation from its accessible menu button", () => {
    const onMenuClick = vi.fn();

    render(<Header onMenuClick={onMenuClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

    expect(onMenuClick).toHaveBeenCalledOnce();
  });

  it("shows the current user and does not render issue search controls", () => {
    render(<Header onMenuClick={vi.fn()} />);

    expect(screen.getByText("Rashid Ali")).toBeInTheDocument();
    expect(screen.getByText("Product team")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Search issues" })).not.toBeInTheDocument();
  });
});
