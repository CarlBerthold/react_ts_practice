const getProducts = async () => {
  const res = await fetch('https://fakestoreapi.com/products');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();

};

export default getProducts;