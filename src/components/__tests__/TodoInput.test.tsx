import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoInput from "../TodoInput";

describe("TodoInput", () => {
  const mockOnAdd = jest.fn();

  beforeEach(() => {
    mockOnAdd.mockClear();
  });

  test("renders input field with placeholder", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    expect(
      screen.getByPlaceholderText("What needs to be done?")
    ).toBeInTheDocument();
  });

  test("calls onAdd when Enter is pressed with non-empty text", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(mockOnAdd).toHaveBeenCalledWith("Test task");
  });

  test("does not call onAdd when Enter is pressed with empty text", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  test("does not call onAdd when Enter is pressed with whitespace-only text", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  test("clears input after adding todo", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Enter", code: 13 });

    expect(input).toHaveValue("");
  });

  test("does not call onAdd for other keys", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "Test task" } });
    fireEvent.keyDown(input, { key: "Space", code: 32 });

    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  test("updates input value when typing", () => {
    render(<TodoInput onAdd={mockOnAdd} />);
    const input = screen.getByPlaceholderText("What needs to be done?");

    fireEvent.change(input, { target: { value: "Test task" } });

    expect(input).toHaveValue("Test task");
  });
});
