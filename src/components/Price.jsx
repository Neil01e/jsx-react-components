import React from "react";
import product from "./Product";

function Price() {
  return <p className="card-price">${product.price}</p>;
}

export default Price;
