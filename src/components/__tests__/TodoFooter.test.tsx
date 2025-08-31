import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoFooter from "../TodoFooter";
import { FilterType } from "../../types/Todo";

describe("TodoFooter", () => {
  const mockOnFilterChange = jest.fn();
  const mockOnClearCompleted = jest.fn();

  beforeEach(() => {
    mockOnFilterChange.mockClear();
    mockOnClearCompleted.mockClear();
  });

  test("renders items count correctly for single item", () => {
    render(
      <TodoFooter
        activeCount={1}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={false}
      />
    );

    expect(screen.getByText("1 item left")).toBeInTheDocument();
  });

  test("renders items count correctly for multiple items", () => {
    render(
      <TodoFooter
        activeCount={5}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={false}
      />
    );

    expect(screen.getByText("5 items left")).toBeInTheDocument();
  });

  test("renders all filter buttons", () => {
    render(
      <TodoFooter
        activeCount={3}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={false}
      />
    );

    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  test("highlights active filter button", () => {
    render(
      <TodoFooter
        activeCount={3}
        filter="active"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={false}
      />
    );

    const activeButton = screen.getByText("Active");
    const allButton = screen.getByText("All");
    const completedButton = screen.getByText("Completed");

    expect(activeButton).toHaveStyle("background: #e91e63");
    expect(allButton).toHaveStyle("background: white");
    expect(completedButton).toHaveStyle("background: white");
  });

  test("calls onFilterChange when filter buttons are clicked", () => {
    render(
      <TodoFooter
        activeCount={3}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={false}
      />
    );

    fireEvent.click(screen.getByText("Active"));
    expect(mockOnFilterChange).toHaveBeenCalledWith("active");

    fireEvent.click(screen.getByText("Completed"));
    expect(mockOnFilterChange).toHaveBeenCalledWith("completed");

    fireEvent.click(screen.getByText("All"));
    expect(mockOnFilterChange).toHaveBeenCalledWith("all");
  });

  test("shows clear completed button when there are completed todos", () => {
    render(
      <TodoFooter
        activeCount={2}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={true}
      />
    );

    expect(screen.getByText("Clear completed")).toBeInTheDocument();
  });

  test("hides clear completed button when there are no completed todos", () => {
    render(
      <TodoFooter
        activeCount={3}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={false}
      />
    );

    expect(screen.queryByText("Clear completed")).not.toBeInTheDocument();
  });

  test("calls onClearCompleted when clear completed button is clicked", () => {
    render(
      <TodoFooter
        activeCount={2}
        filter="all"
        onFilterChange={mockOnFilterChange}
        onClearCompleted={mockOnClearCompleted}
        hasCompleted={true}
      />
    );

    const clearButton = screen.getByText("Clear completed");
    fireEvent.click(clearButton);

    expect(mockOnClearCompleted).toHaveBeenCalled();
  });
});
