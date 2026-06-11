import Product from "./Product";
function ProductsContainer() {
  const products = [
    {
      id: "1",
      name: "Casual Cotton Shirt",
      brand: "Adidas",
      price: 1200,
      rating: 4.5,
      image: "images/products/f1.jpg",
    },
    {
      id: "2",
      name: "Premium Hoodie",
      brand: "Nike",
      price: 5000,
      rating: 4.8,
      image: "images/products/f2.jpg",
    },
    {
      id: "3",
      name: "Printed Summer Shirt",
      brand: "Puma",
      price: 1800,
      rating: 4.7,
      image: "images/products/f3.jpg",
    },
    {
      id: "4",
      name: "Formal Office Shirt",
      brand: "Levis",
      price: 2200,
      rating: 4.4,
      image: "images/products/f4.jpg",
    },
    {
      id: "5",
      name: "Checked Casual Shirt",
      brand: "Adidas",
      price: 1700,
      rating: 4.6,
      image: "images/products/f5.jpg",
    },
    {
      id: "6",
      name: "Oversized T-Shirt",
      brand: "Nike",
      price: 1400,
      rating: 4.1,
      image: "images/products/f6.jpg",
    },
    {
      id: "7",
      name: "Classic White Shirt",
      brand: "Peter England",
      price: 2100,
      rating: 4.8,
      image: "images/products/f7.jpg",
    },
    {
      id: "07TXxTuisMI",
      name: "Black Hoodie",
      brand: "Puma",
      price: 3000,
      rating: 4.6,
      image: "images/products/n1.jpg",
    },
  ];
  return (
    <section className="p-10">
      <h2
        className="
          text-3xl
          font-bold
          mb-8
        "
      >
        Featured Products
      </h2>

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-6
        "
      >
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductsContainer;
