import type { ProductProps } from "../types/ProductProps";

const Product = ({ product }: ProductProps) => {
  const handleAddToCart = (productId: string) => {
    alert(`Adding product with ID: ${productId}`);
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div
      className="
                border
                border-gray-200
                rounded-3xl
                overflow-hidden
                hover:scale-105
                hover:shadow-xl
                transition-all
                duration-300
                bg-white
            "
    >
      <img
        src={product.image}
        alt="Product"
        className="w-full h-72 object-cover"
      />

      <div className="p-4">
        <span className="text-gray-400 text-sm">{product.brand}</span>

        <h3 className="font-semibold text-lg my-2">{product.name}</h3>

        <div className="flex gap-1 text-yellow-500">⭐{product.rating} </div>

        <div className="flex justify-between items-center mt-3">
          <h4 className="text-[#088178] font-bold text-xl">
            ₹{product.price.toLocaleString()}
          </h4>

          <button
            className="h-11 w-11 rounded-full bg-[#e8f6ea] text-[#088178] flex
                      items-center
                      justify-center"
            onClick={() => handleAddToCart(product.id)}
          >
            🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
