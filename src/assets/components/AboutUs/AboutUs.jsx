import axios from "axios";
import { useEffect, useState } from "react";

export default function AboutUs() {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    const { data } = await axios.get(
      "https://dummyjson.com/products"
    );
    setProducts(data.products);
  }
  
  useEffect(() => {
    getProducts() ;
  }, []);

  return (
    <div className="container">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <div className="card h-100">
              <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
                />
              <div className="card-body">
                <h5 className="fw-bold">{product.title}</h5>
                <p  className="text-danger">{product.price}$</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}