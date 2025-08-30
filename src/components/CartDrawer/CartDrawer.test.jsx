import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CartDrawer from "./CartDrawer";
import * as utils from "../../helpers/utils";

jest.mock("next/image", () => (props) => {
  return <img {...props} alt={props.alt} />;
});

describe("CartDrawer", () => {
  jest
    .spyOn(utils, "formatPrice")
    .mockImplementation((price) => `$${price.toFixed(2)}`);

  const products = [
    { id: 1, title: "Product One", price: 10 },
    { id: 2, title: "Product Two", price: 20 },
  ];

  const cartItems = {
    1: 2,
    2: 1,
  };

  const onClose = jest.fn();
  const addToCart = jest.fn();
  const removeFromCart = jest.fn();
  const clearCart = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders cart items and formatted total price", () => {
    render(
      <CartDrawer
        products={products}
        cartItems={cartItems}
        onClose={onClose}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    );

    expect(screen.getByTestId("cartItem-0-Product One")).toBeInTheDocument();
    expect(screen.getByTestId("cartItem-1-Product Two")).toBeInTheDocument();

    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();

    expect(
      screen.getByTestId("cartItem-0-Product One.price")
    ).toHaveTextContent("$20.00");
    expect(
      screen.getByTestId("cartItem-1-Product Two.price")
    ).toHaveTextContent("$20.00");

    expect(screen.getByText("Total: $40.00")).toBeInTheDocument();
  });

  test("calls onClose when backdrop or close button clicked", () => {
    render(
      <CartDrawer
        products={products}
        cartItems={cartItems}
        onClose={onClose}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    );

    fireEvent.click(screen.getByTestId("backdrop"));

    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByLabelText("Close Cart"));

    expect(onClose).toHaveBeenCalledTimes(2);
  });

  test("calls addToCart and removeFromCart when respective buttons clicked", () => {
    render(
      <CartDrawer
        products={products}
        cartItems={cartItems}
        onClose={onClose}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    );

    fireEvent.click(screen.getByLabelText("Remove one Product One"));
    expect(removeFromCart).toHaveBeenCalledWith(1);

    fireEvent.click(screen.getByLabelText("Add one Product Two"));
    expect(addToCart).toHaveBeenCalledWith(2);
  });

  test("calls clearCart when Clear Cart button clicked", () => {
    render(
      <CartDrawer
        products={products}
        cartItems={cartItems}
        onClose={onClose}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    );

    fireEvent.click(screen.getByText("Clear Cart"));
    expect(clearCart).toHaveBeenCalledTimes(1);
  });

  test("renders empty cart message when no items", () => {
    render(
      <CartDrawer
        products={products}
        cartItems={{}}
        onClose={onClose}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    );

    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();

    expect(screen.queryByText("Clear Cart")).not.toBeInTheDocument();
  });
});
