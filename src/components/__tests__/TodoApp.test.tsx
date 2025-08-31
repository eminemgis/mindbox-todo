import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoApp from "../TodoApp";

describe("TodoApp", () => {
  test("renders title", () => {
    render(<TodoApp />);
    expect(screen.getByText("todos")).toBeInTheDocument();
  });

  test("renders input field", () => {
    render(<TodoApp />);
    expect(
      screen.getByPlaceholderText("What needs to be done?")
    ).toBeInTheDocument();
  });

  test("adds new todo when pressing Enter", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(screen.getByText("Test task")).toBeInTheDocument();
  });

  test("does not add empty todo", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(screen.queryByText("   ")).not.toBeInTheDocument();
  });

  test("toggles todo completion", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    // Add a todo
    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();

    // Toggle completion
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  test("deletes todo", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    // Add a todo
    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(screen.getByText("Test task")).toBeInTheDocument();

    // Delete todo
    const deleteButton = screen.getByText("×");
    fireEvent.click(deleteButton);

    expect(screen.queryByText("Test task")).not.toBeInTheDocument();
  });

  test("filters todos correctly", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    // Add multiple todos
    fireEvent.change(input, { target: { value: "Task 1" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    fireEvent.change(input, { target: { value: "Task 2" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    // Complete first task
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]);

    // Check Active filter
    fireEvent.click(screen.getByText("Active"));
    expect(screen.getByText("Task 2")).toBeInTheDocument();
    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();

    // Check Completed filter
    fireEvent.click(screen.getByText("Completed"));
    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.queryByText("Task 2")).not.toBeInTheDocument();

    // Check All filter
    fireEvent.click(screen.getByText("All"));
    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.getByText("Task 2")).toBeInTheDocument();
  });

  test("clears completed todos", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    // Add multiple todos
    fireEvent.change(input, { target: { value: "Task 1" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    fireEvent.change(input, { target: { value: "Task 2" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    // Complete first task
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]);

    // Clear completed
    const clearButton = screen.getByText("Clear completed");
    fireEvent.click(clearButton);

    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
    expect(screen.getByText("Task 2")).toBeInTheDocument();
  });

  test("shows correct items count", () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    // Add a todo
    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(screen.getByText("1 item left")).toBeInTheDocument();

    // Add another todo
    fireEvent.change(input, { target: { value: "Another task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(screen.getByText("2 items left")).toBeInTheDocument();
  });
});
