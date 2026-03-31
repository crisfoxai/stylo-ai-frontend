import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { Toaster } from "@/components/providers/toaster";
import { toast } from "@/components/ui/toast";

describe("Toaster", () => {
  it("renders without crashing", () => {
    render(<Toaster />);
  });

  it("shows a toast when toast() is called", async () => {
    render(<Toaster />);
    act(() => {
      toast({ title: "Test Toast", description: "Test description" });
    });
    expect(screen.getByText("Test Toast")).toBeInTheDocument();
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("shows destructive variant toast", () => {
    render(<Toaster />);
    act(() => {
      toast({ title: "Error", variant: "destructive" });
    });
    expect(screen.getByText("Error")).toBeInTheDocument();
  });

  it("removes toast after timeout", () => {
    vi.useFakeTimers();
    render(<Toaster />);
    act(() => {
      toast({ title: "Temporary" });
    });
    expect(screen.getByText("Temporary")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(5100);
    });
    expect(screen.queryByText("Temporary")).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});
