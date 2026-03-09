import { Link, Outlet } from "react-router-dom";
import { productList } from "../data/productList";

export default function Products() {
  return (
    <>
      <h1>Products</h1>
      <Outlet />
      {productList.map((product) => (
        <Link to={`/products/${product.id}`}> {product.name} </Link>
      ))}
    </>
  );
}
