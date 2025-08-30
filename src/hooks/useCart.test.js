import { renderHook, act } from "@testing-library/react";
import { useCart } from "./useCart";

describe("useCart hook", () => {
  test("addToCart adds new product and increments quantity", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(1);
    });
    expect(result.current.cartItems).toEqual({ 1: 1 });
    expect(result.current.totalQuantity).toBe(1);

    act(() => {
      result.current.addToCart(1);
    });
    expect(result.current.cartItems).toEqual({ 1: 2 });
    expect(result.current.totalQuantity).toBe(2);

    act(() => {
      result.current.addToCart(2);
    });
    expect(result.current.cartItems).toEqual({ 1: 2, 2: 1 });
    expect(result.current.totalQuantity).toBe(3);
  });

  test("removeFromCart decreases quantity or removes product", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(1);
      result.current.addToCart(1);
      result.current.addToCart(2);
    });
    expect(result.current.cartItems).toEqual({ 1: 2, 2: 1 });

    act(() => {
      result.current.removeFromCart(1);
    });
    expect(result.current.cartItems).toEqual({ 1: 1, 2: 1 });
    expect(result.current.totalQuantity).toBe(2);

    act(() => {
      result.current.removeFromCart(2);
    });
    expect(result.current.cartItems).toEqual({ 1: 1 });
    expect(result.current.totalQuantity).toBe(1);

    act(() => {
      result.current.removeFromCart(1);
    });
    expect(result.current.cartItems).toEqual({});
    expect(result.current.totalQuantity).toBe(0);
  });

  test("clearCart empties the cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(1);
      result.current.addToCart(2);
    });
    expect(result.current.totalQuantity).toBe(2);

    act(() => {
      result.current.clearCart();
    });
    expect(result.current.cartItems).toEqual({});
    expect(result.current.totalQuantity).toBe(0);
  });
});
