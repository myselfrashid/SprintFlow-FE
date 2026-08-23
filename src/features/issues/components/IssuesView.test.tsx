import { act, fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { makeStore } from "@/src/store/store";

import IssuesView from "./IssuesView";

const renderIssuesView = () =>
  render(
    <Provider store={makeStore()}>
      <IssuesView />
    </Provider>,
  );

describe("IssuesView search", () => {
  const originalPlatform = navigator.platform;

  beforeEach(() => {
    window.history.replaceState({}, "", "/issues");
    Object.defineProperty(navigator, "platform", {
      configurable: true,
      value: "Win32",
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    window.history.replaceState({}, "", "/");
    Object.defineProperty(navigator, "platform", {
      configurable: true,
      value: originalPlatform,
    });
  });

  it("restores the search from the issues URL parameter after page load", () => {
    window.history.replaceState({}, "", "/issues?issues=payment");

    renderIssuesView();

    expect(screen.getByRole("textbox", { name: "Search issues by title" })).toHaveValue(
      "payment",
    );
    expect(screen.getByText("Refactor payment flow")).toBeInTheDocument();
    expect(screen.queryByText("Improve mobile navigation")).not.toBeInTheDocument();
  });

  it("writes search text to the URL while preserving existing parameters", () => {
    window.history.replaceState({}, "", "/issues?status=open");
    renderIssuesView();

    fireEvent.change(screen.getByRole("textbox", { name: "Search issues by title" }), {
      target: { value: "dashboard" },
    });

    expect(new URLSearchParams(window.location.search).get("issues")).toBe("dashboard");
    expect(new URLSearchParams(window.location.search).get("status")).toBe("open");
  });

  it("writes every selected filter to the URL", () => {
    renderIssuesView();

    fireEvent.change(screen.getByRole("combobox", { name: "Filter by status" }), {
      target: { value: "IN_PROGRESS" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Filter by priority" }), {
      target: { value: "HIGH" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Filter by project" }), {
      target: { value: "mobile-app" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Filter by assignee" }), {
      target: { value: "user-3" },
    });

    const params = new URLSearchParams(window.location.search);
    expect(params.get("status")).toBe("IN_PROGRESS");
    expect(params.get("priority")).toBe("HIGH");
    expect(params.get("project")).toBe("mobile-app");
    expect(params.get("assignee")).toBe("user-3");
  });

  it("restores filters from the URL after page load", () => {
    window.history.replaceState(
      {},
      "",
      "/issues?status=IN_PROGRESS&priority=HIGH&project=mobile-app&assignee=user-3",
    );

    renderIssuesView();

    expect(screen.getByRole("combobox", { name: "Filter by status" })).toHaveValue(
      "IN_PROGRESS",
    );
    expect(screen.getByRole("combobox", { name: "Filter by priority" })).toHaveValue(
      "HIGH",
    );
    expect(screen.getByRole("combobox", { name: "Filter by project" })).toHaveValue(
      "mobile-app",
    );
    expect(screen.getByRole("combobox", { name: "Filter by assignee" })).toHaveValue(
      "user-3",
    );
    expect(screen.getByText("Improve mobile navigation")).toBeInTheDocument();
    expect(screen.queryByText("Refactor payment flow")).not.toBeInTheDocument();
  });

  it("removes the issues parameter when search is cleared", () => {
    window.history.replaceState({}, "", "/issues?issues=payment&status=open");
    renderIssuesView();

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(new URLSearchParams(window.location.search).has("issues")).toBe(false);
    expect(new URLSearchParams(window.location.search).get("status")).toBe("open");
  });

  it("clears all issue filters without removing unrelated parameters", () => {
    window.history.replaceState(
      {},
      "",
      "/issues?issues=mobile&status=IN_PROGRESS&priority=HIGH&project=mobile-app&assignee=user-3&view=table",
    );
    renderIssuesView();

    fireEvent.click(screen.getByRole("button", { name: "Clear" }));

    const params = new URLSearchParams(window.location.search);
    expect(params.has("issues")).toBe(false);
    expect(params.has("status")).toBe(false);
    expect(params.has("priority")).toBe(false);
    expect(params.has("project")).toBe(false);
    expect(params.has("assignee")).toBe(false);
    expect(params.get("view")).toBe("table");
  });

  it("focuses and selects issue search with Ctrl + K", () => {
    window.history.replaceState({}, "", "/issues?issues=payment");
    renderIssuesView();
    const searchInput = screen.getByRole("textbox", {
      name: "Search issues by title",
    }) as HTMLInputElement;
    const selectSpy = vi.spyOn(searchInput, "select");

    expect(screen.getByText("Ctrl + K")).toBeInTheDocument();
    expect(searchInput).toHaveAttribute("aria-keyshortcuts", "Control+K");

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });

    expect(searchInput).toHaveFocus();
    expect(selectSpy).toHaveBeenCalledOnce();
  });

  it("shows the Command shortcut and handles Meta + K on Apple platforms", () => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, "platform", {
      configurable: true,
      value: "MacIntel",
    });
    renderIssuesView();

    act(() => vi.runOnlyPendingTimers());
    const searchInput = screen.getByRole("textbox", { name: "Search issues by title" });
    fireEvent.keyDown(window, { key: "k", metaKey: true });

    expect(screen.getByText("⌘ K")).toBeInTheDocument();
    expect(searchInput).toHaveAttribute("aria-keyshortcuts", "Meta+K");
    expect(searchInput).toHaveFocus();
  });
});
