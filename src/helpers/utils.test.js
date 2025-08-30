import { formatPrice } from "./utils"; // Adjust the import path as needed

describe("formatPrice", () => {
  it("formats numbers as INR currency with two decimal places", () => {
    expect(formatPrice(0)).toBe("₹0.00");
    expect(formatPrice(1234)).toBe("₹1,234.00");
    expect(formatPrice(1234.5)).toBe("₹1,234.50");
    expect(formatPrice(1234.567)).toBe("₹1,234.57");
    expect(formatPrice(-987.6)).toBe("-₹987.60");
  });
});
