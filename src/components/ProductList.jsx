import { useMemo, useState } from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";
import Filters from "./Filters";

const ProductList = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      result = result.filter(p => p.category === category);
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, sort]);

  if (filteredProducts.length === 0) {
    return <p>No products found</p>;
  }

  return (
    <>
      <Filters
        setSearch={setSearch}
        setCategory={setCategory}
        setSort={setSort}
      />

      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
};

export default ProductList;
