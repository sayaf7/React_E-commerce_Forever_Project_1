import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { shopContext } from "../Component/Context/ShopContext";
import { CartContext } from "../Component/Context/CartContext";
import starImage from "../assets/Image/Star.png";
import { toast } from "react-toastify";

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { products } = useContext(shopContext);
  const { addToCart } = useContext(CartContext);

  const productData = products.find((item, index) =>
    item._id ? item._id === id : index.toString() === id
  );

  const [selectedSize, setSelectedSize] = useState(null);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  if (!productData) {
    return <div className="p-10 text-xl">Product not found</div>;
  }

  const images =
    productData.image?.length > 0
      ? productData.image
      : [productData.image];

  // ✅ ADD TO CART (WITH LOGIN CHECK)
  const handleAddToCart = () => {
    const token = localStorage.getItem("token");

    // ❌ NOT LOGGED IN
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    // ❌ SIZE NOT SELECTED
    if (!selectedSize) {
      toast.error("Please select size ❌");
      return;
    }

    // ✅ ADD TO CART
    addToCart(
      {
        id: productData._id || productData.id,
        name: productData.name,
        price: productData.price,
        image: productData.image,
      },
      selectedSize
    );

    toast.success("Added to cart 🛒");
    navigate("/cart");
  };

  return (
    <div className="flex flex-col lg:flex-row mx-5 lg:mx-32 gap-10 mt-12">

      {/* IMAGE SECTION */}
      <div className="flex gap-4">

        {/* THUMBNAILS */}
        <div className="flex flex-col gap-3">
          {images.slice(0, 4).map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setMainImageIndex(i)}
              className={`w-40 h-50 object-cover border cursor-pointer ${
                mainImageIndex === i
                  ? "border-black"
                  : "border-gray-300"
              }`}
              alt="thumb"
            />
          ))}
        </div>

        {/* MAIN IMAGE */}
        <div>
          <img
            className="w-[650px] h-[400px] object-cover"
            src={images[mainImageIndex]}
            alt={productData.name}
          />
        </div>

      </div>

      {/* DETAILS */}
      <div className="flex flex-col space-y-4">

        <h1 className="text-2xl font-medium">{productData.name}</h1>

        {/* STARS */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <img key={i} className="h-5 w-5" src={starImage} alt="star" />
          ))}
        </div>

        <div className="text-2xl font-medium">
          ${productData.price}
        </div>

        <p className="text-gray-600">
          {productData.description}
        </p>

        {/* SIZE */}
        <div>
          <h3 className="font-medium mb-2">Select Size</h3>
          <div className="flex gap-3">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`border w-12 h-10 ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "bg-gray-100"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* ADD TO CART BUTTON */}
        <button
          onClick={handleAddToCart}
          className="bg-black text-white w-44 h-12"
        >
          ADD TO CART
        </button>

      </div>
    </div>
  );
}

export default Product;