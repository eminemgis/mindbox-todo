import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("renders todo app", () => {
  render(<App />);
  expect(screen.getByText("todos")).toBeInTheDocument();
  expect(
    screen.getByPlaceholderText("What needs to be done?")
  ).toBeInTheDocument();
});
