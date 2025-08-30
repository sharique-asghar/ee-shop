import { renderHook, waitFor } from "@testing-library/react";
import { useProducts } from "./useProducts";
import * as ecommerceServices from "../services/ecommerceServices";

describe("useProducts hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should set loading true while fetching and then update products", async () => {
    const products = [
      { id: 1, title: "Product 1", price: 10 },
      { id: 2, title: "Product 2", price: 20 },
    ];

    jest
      .spyOn(ecommerceServices, "getProductsData")
      .mockResolvedValue(products);

    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);

    // Wait for hook to update after async fetch
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.products).toEqual(products);

      expect(ecommerceServices.getProductsData).toHaveBeenCalledTimes(1);
    });
  });

  test("should handle error and reset loading", async () => {
    jest
      .spyOn(ecommerceServices, "getProductsData")
      .mockRejectedValue(new Error("fetch error"));

    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.products).toEqual([]);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "Error fetching videos:",
        expect.any(Error)
      );
    });

    consoleErrorSpy.mockRestore();
  });
});
