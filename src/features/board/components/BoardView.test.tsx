import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { makeStore } from "@/src/store/store";

const sensorMocks = vi.hoisted(() => ({
  KeyboardSensor: class KeyboardSensor {},
  PointerSensor: class PointerSensor {},
  useSensor: vi.fn((sensor: unknown, options?: unknown) => ({ sensor, options })),
  useSensors: vi.fn((...sensors: unknown[]) => sensors),
}));

vi.mock("@dnd-kit/core", () => ({
  DndContext: ({ children }: { children: ReactNode }) => children,
  DragOverlay: ({ children }: { children: ReactNode }) => children,
  KeyboardSensor: sensorMocks.KeyboardSensor,
  PointerSensor: sensorMocks.PointerSensor,
  useSensor: sensorMocks.useSensor,
  useSensors: sensorMocks.useSensors,
  useDroppable: () => ({ setNodeRef: vi.fn(), isOver: false }),
  useDraggable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: vi.fn(),
    transform: null,
    isDragging: false,
  }),
}));

import BoardView from "./BoardView";

describe("BoardView accessibility", () => {
  it("registers both pointer and keyboard drag sensors", () => {
    render(
      <Provider store={makeStore()}>
        <BoardView />
      </Provider>,
    );

    expect(sensorMocks.useSensor).toHaveBeenCalledWith(
      sensorMocks.PointerSensor,
      expect.any(Object),
    );
    expect(sensorMocks.useSensor).toHaveBeenCalledWith(sensorMocks.KeyboardSensor);
  });
});
