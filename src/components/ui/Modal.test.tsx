import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Modal from "./Modal";

describe("Modal", () => {
  it("opens as a native modal dialog with an accessible description", () => {
    render(
      <Modal title="Edit issue" description="Update issue details" onClose={vi.fn()}>
        <button type="button">Save</button>
      </Modal>,
    );

    const dialog = screen.getByRole("dialog", { name: "Edit issue" });
    expect(dialog).toHaveAttribute("open");
    expect(dialog).toHaveAccessibleDescription("Update issue details");
  });

  it("closes through the native cancel event", () => {
    const onClose = vi.fn();
    render(
      <Modal title="Issue details" onClose={onClose}>
        <p>Details</p>
      </Modal>,
    );

    fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("locks background scrolling and restores it when unmounted", () => {
    const { unmount } = render(
      <Modal title="Issue details" onClose={vi.fn()}>
        <p>Details</p>
      </Modal>,
    );

    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("");
  });
});
