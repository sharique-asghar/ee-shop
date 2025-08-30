import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "./Button";

describe("Button component", () => {
  test("renders with children text", () => {
    render(<Button dataTestId="btn">Click me</Button>);
    const button = screen.getByTestId("btn");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Click me");
  });

  test("calls onClick handler when clicked", () => {
    const onClickMock = jest.fn();
    render(
      <Button dataTestId="btn" onClick={onClickMock}>
        Press
      </Button>
    );
    const button = screen.getByTestId("btn");
    fireEvent.click(button);
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  test("applies additional CSS class", () => {
    render(
      <Button dataTestId="btn" className="custom-class">
        Styled
      </Button>
    );
    const button = screen.getByTestId("btn");
    expect(button).toHaveClass("custom-class");
  });

  test("sets type attribute", () => {
    render(
      <Button dataTestId="btn" type="submit">
        Submit
      </Button>
    );
    const button = screen.getByTestId("btn");
    expect(button).toHaveAttribute("type", "submit");
  });

  test("sets aria-label when provided", () => {
    render(
      <Button dataTestId="btn" ariaLabel="Custom label">
        Label
      </Button>
    );
    const button = screen.getByTestId("btn");
    expect(button).toHaveAttribute("aria-label", "Custom label");
  });
});
