import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ProductTile from "./ProductTile";

const product = {
  id: 1,
  image: "https://example.com/image.jpg",
  title: "Test Product",
  price: 12.5,
  description: "Test Description",
};

test("renders product details and responds to Add to Cart", () => {
  const onAddToCart = jest.fn();
  render(<ProductTile product={product} addToCart={onAddToCart} />);

  expect(screen.getByTestId(`product-${product.id}.title`)).toBeInTheDocument();
  expect(screen.getByTestId(`product-${product.id}.price`)).toBeInTheDocument();
  expect(screen.getByTestId(`product-${product.id}.desc`)).toBeInTheDocument();

  const button = screen.getByTestId(`product-${product.id}.addToCartButton`);
  fireEvent.click(button);
  expect(onAddToCart).toHaveBeenCalledWith(1);
});
