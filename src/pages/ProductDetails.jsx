import { useParams } from "react-router-dom";
import { productList } from "../data/productList";

export default function ProductDetails() {
  const { ID } = useParams();
  const selectedProduct = productList.find((product) => product.id === ID);

  if (!selectedProduct) return <h3>No product found</h3>;
  return (
    <div style={{ border: "solid white" }}>
      <h3>{selectedProduct.name}</h3>
      <p>{selectedProduct.description}</p>
      <p>{selectedProduct.price}kr</p>
    </div>
  );
}
