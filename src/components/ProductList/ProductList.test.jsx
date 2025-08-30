import React from "react";
import { render, screen } from "@testing-library/react";
import ProductList from "./ProductList";

jest.mock("../../components/ProductTile/ProductTile", () => (props) => {
  return (
    <div data-testid="product-tile">
      {props.product.title} - Qty: {props.quantity}
    </div>
  );
});

describe("ProductList", () => {
  const sampleProducts = [
    {
      id: 1,
      title: "Product 1",
      image: "img1.jpg",
      price: 10,
      description: "Desc 1",
    },
    {
      id: 2,
      title: "Product 2",
      image: "img2.jpg",
      price: 20,
      description: "Desc 2",
    },
  ];

  const mockAddToCart = jest.fn();
  const mockRemoveFromCart = jest.fn();

  const sampleCartItems = {
    1: 2,
    2: 0,
  };

  test("renders product list section", () => {
    render(
      <ProductList
        products={sampleProducts}
        cartItems={sampleCartItems}
        onAddToCart={mockAddToCart}
        removeFromCart={mockRemoveFromCart}
      />
    );

    const listSection = screen.getByTestId("ee-product-list");
    expect(listSection).toBeInTheDocument();
  });

  test("renders correct number of ProductTile components with quantities", () => {
    render(
      <ProductList
        products={sampleProducts}
        cartItems={sampleCartItems}
        onAddToCart={mockAddToCart}
        removeFromCart={mockRemoveFromCart}
      />
    );

    const productTiles = screen.getAllByTestId("product-tile");
    expect(productTiles).toHaveLength(sampleProducts.length);

    expect(productTiles[0].textContent).toContain("Product 1");
    expect(productTiles[0].textContent).toContain("Qty: 2");

    expect(productTiles[1].textContent).toContain("Product 2");
    expect(productTiles[1].textContent).toContain("Qty: 0");
  });
});
