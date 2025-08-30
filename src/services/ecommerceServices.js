export const getProductsData = async () => {
  const controller = new AbortController();
  const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/products.json`;

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });
    if (response.status !== 200) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in getting products data", err);
    throw err;
  }
};
