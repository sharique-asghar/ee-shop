import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "./Navbar";

jest.mock("next/image", () => (props) => {
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt} />;
});

describe("Navbar component", () => {
  const mockOnCartToggle = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders brand logo with correct src and alt", () => {
    render(<Navbar totalQuantity={0} onCartToggle={mockOnCartToggle} />);
    const logo = screen.getByTestId("brand-logo").querySelector("img");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute(
      "src",
      "https://www.equalexperts.com/wp-content/uploads/2024/10/2024-Logo.svg"
    );
    expect(logo).toHaveAttribute("alt", "EE logo");
  });

  test("renders cart button and triggers callback on click", () => {
    render(<Navbar totalQuantity={0} onCartToggle={mockOnCartToggle} />);
    const button = screen.getByTestId("cart-button");
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(mockOnCartToggle).toHaveBeenCalledTimes(1);
  });

  test("does not render badge if totalQuantity is zero", () => {
    render(<Navbar totalQuantity={0} onCartToggle={mockOnCartToggle} />);
    const badge = screen.queryByTestId("cart-total-quantity");
    expect(badge).toBeNull();
  });

  test("renders badge with correct quantity when totalQuantity is > 0", () => {
    render(<Navbar totalQuantity={10} onCartToggle={mockOnCartToggle} />);
    const badge = screen.getByTestId("cart-total-quantity");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("10");
  });
});
