import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoList from "../TodoList";
import { Todo } from "../../types/Todo";

describe("TodoList", () => {
  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnToggle.mockClear();
    mockOnDelete.mockClear();
  });

  test("renders empty message when no todos", () => {
    render(
      <TodoList todos={[]} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    expect(screen.getByText("No tasks to display")).toBeInTheDocument();
  });

  test("renders single todo", () => {
    const todos: Todo[] = [{ id: "1", text: "Test task", completed: false }];

    render(
      <TodoList todos={todos} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    expect(screen.getByText("Test task")).toBeInTheDocument();
  });

  test("renders multiple todos", () => {
    const todos: Todo[] = [
      { id: "1", text: "First task", completed: false },
      { id: "2", text: "Second task", completed: true },
      { id: "3", text: "Third task", completed: false },
    ];

    render(
      <TodoList todos={todos} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    expect(screen.getByText("First task")).toBeInTheDocument();
    expect(screen.getByText("Second task")).toBeInTheDocument();
    expect(screen.getByText("Third task")).toBeInTheDocument();
  });

  test("passes correct props to TodoItem components", () => {
    const todos: Todo[] = [{ id: "1", text: "Test task", completed: false }];

    render(
      <TodoList todos={todos} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    // Check that the todo text is rendered
    expect(screen.getByText("Test task")).toBeInTheDocument();

    // Check that checkbox is present (rendered by TodoItem)
    expect(screen.getByRole("checkbox")).toBeInTheDocument();

    // Check that delete button is present (rendered by TodoItem)
    expect(screen.getByText("×")).toBeInTheDocument();
  });
});
