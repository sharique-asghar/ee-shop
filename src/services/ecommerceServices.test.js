import { getProductsData } from "./ecommerceServices";

const API_BASE_URL = "http://mockedapi.com";

describe("getProductsData", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_BASE_URL = API_BASE_URL;
    global.fetch = jest.fn();
    global.AbortController = jest.fn(() => ({
      signal: "signal",
      abort: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test("fetches and returns products data on 200 response", async () => {
    const mockData = [{ id: 1, title: "Product 1" }];
    const mockResponse = {
      status: 200,
      json: jest.fn().mockResolvedValue(mockData),
    };
    fetch.mockResolvedValue(mockResponse);

    const data = await getProductsData();

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(`${API_BASE_URL}/products.json`, {
      signal: "signal",
    });
    expect(data).toEqual(mockData);
    expect(mockResponse.json).toHaveBeenCalledTimes(1);
  });

  test("throws error when response status is not 200", async () => {
    const mockResponse = { status: 500 };
    fetch.mockResolvedValue(mockResponse);

    await expect(getProductsData()).rejects.toThrow(
      "Network response was not ok"
    );
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  test("throws error on fetch failure", async () => {
    const fetchError = new Error("Failed to fetch");
    fetch.mockRejectedValue(fetchError);

    await expect(getProductsData()).rejects.toThrow(fetchError);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
