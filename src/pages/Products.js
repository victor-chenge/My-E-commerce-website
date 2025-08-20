import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Wireless Headphones", price: 99, image: "https://via.placeholder.com/200" },
    { id: 2, name: "Gaming Laptop", price: 1200, image: "https://via.placeholder.com/200" },
      { id: 3, name: "Smartphone", price: 699, image: "https://via.placeholder.com/200" },
        { id: 4, name: "Smartwatch", price: 199, image: "https://via.placeholder.com/200" }
        ];

        function Products() {
          return (
              <div className="container">
                    <h1>Our Products</h1>
                          <div className="products-grid">
                                  {products.map(item => (
                                            <ProductCard key={item.id} product={item} />
                                                    ))}
                                                          </div>
                                                              </div>
                                                                );
                                                                }

                                                                export default Products;