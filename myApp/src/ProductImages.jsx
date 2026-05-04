import React, { useEffect, useState } from "react";

const ProductImages = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const ITEMS_PER_PAGE = 4;

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);

  const images = products.map((p) => p.thumbnail);

  const currentImages = images.slice(currentIndex, currentIndex + ITEMS_PER_PAGE);

  const handleNext = () => {
    setCurrentIndex((prev) => prev + ITEMS_PER_PAGE);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => prev - ITEMS_PER_PAGE);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Product Images</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
        {currentImages.map((img, index) => (
          <img key={index} src={img} alt="product" width="150" height="150" />
        ))}
      </div>
      <div style={{ marginTop: "20px" }}>
        <button onClick={handlePrev} disabled={currentIndex === 0}>
          PREVIOUS
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex + ITEMS_PER_PAGE >= images.length}
          style={{ marginLeft: "10px" }}
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default ProductImages;