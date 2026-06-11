import { useState } from "react";
import type { Customer } from "../types/Customer";

function AddToCart() {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [customer, setCustomer] = useState<Customer>({
    id: "1",
    name: "customer1",
    email: "customer1@gmail.com",
    phone: "2345234234",
    password: "customer@123",
  });

  const [products, setProducts] = useState([
    {
      id: "1",
      name: "Product 1",
      brand: "Brand A",
      price: 1000,
      rating: 4.5,
      image: "https://via.placeholder.com/300x200",
    },
    {
      id: "2",
      name: "Product 2",
      brand: "Brand B",
      price: 1500,
      rating: 4.0,
      image: "https://via.placeholder.com/300x200",
    },
  ]);
  const addMoreProducts = () => {
    const newProducts = [
      {
        id: "3",
        name: "Product 3",
        brand: "Brand C",
        price: 2000,
        rating: 4.8,
        image: "https://via.placeholder.com/300x200",
      },
      {
        id: "4",
        name: "Product 4",
        brand: "Brand D",
        price: 2500,
        rating: 4.2,
        image: "https://via.placeholder.com/300x200",
      },
    ];
    setProducts([...products, ...newProducts]);
  };
  const handleAddToCart = () => {
    setCount(count + 1);
  };
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">State Management Examples</h1>
      <div className=" flex flex-row items-center justify-center">
        <div className="p-4 bg-white rounded-md shadow-md mx-5">
          <h2 className="text-xl font-bold mb-4">Number State</h2>
          <h2 className="text-2xl font-bold mb-4">Count: {count}</h2>

          <button
            className="bg-green-500 text-white px-4 py-2 mt-10 rounded-md hover:bg-green-600 transition"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
        <div className="p-4 bg-white rounded-md shadow-md mx-5">
          <h2 className="text-xl font-bold mb-4">String State</h2>
          <input
            type="text"
            placeholder="Search Products"
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={handleSearchChange}
          />

          <p>Searching for: {search}</p>
        </div>

        <div className="p-4 bg-white rounded-md shadow-md mx-5">
          <h2 className="text-xl font-bold mb-4">Boolean State</h2>
          <h2>{loggedIn ? "Welcome Customer" : "Please Login"}</h2>

          <button
            className="bg-blue-500 text-white px-4 py-2 mt-10 rounded-md hover:bg-blue-600 transition"
            onClick={() => setLoggedIn(!loggedIn)}
          >
            Toggle Login
          </button>
        </div>
        <div className="p-4 bg-white rounded-md shadow-md mx-5">
          <h2 className="text-xl font-bold mb-4">Object State</h2>
          <h2>{customer.name}</h2>
          <h2>{customer.email}</h2>
          <h2>{customer.phone}</h2>
          <h2>{customer.password}</h2>
          <button
            className="bg-purple-500 text-white px-4 py-2 mt-10 rounded-md hover:bg-purple-600 transition"
            onClick={() =>
              setCustomer({
                ...customer,
                name: "Updated Customer",
                email: "updatedcustomer@gmail.com",
                phone: "9876543210",
              })
            }
          >
            Update Customer
          </button>
        </div>
      </div>

      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border bg-white border-gray-200 rounded-3xl overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 bg-white"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-bold mb-2">{product.name}</h2>
                <p className="text-lg font-semibold">
                  ${product.price.toFixed(2)}
                </p>
                <p className="text-gray-600">Brand: {product.brand}</p>
                <p className="text-yellow-500">Rating: {product.rating}</p>
              </div>
            </div>
          ))}
        </div>
        <button
          className="bg-green-500 text-white px-4 py-2 mt-10 rounded-md hover:bg-green-600 transition"
          onClick={addMoreProducts}
        >
          Load More Products
        </button>
      </div>
    </div>
  );
}
export default AddToCart;
