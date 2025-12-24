import React from "react";
import product from "./Product";

function Image() {
  return (
    <img src={product.imageUrl} alt={product.name} className="product-image" />
  );
}

export default Image;
