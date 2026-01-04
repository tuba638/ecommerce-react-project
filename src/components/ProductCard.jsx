import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
    const { dispatch } = useCart();

    const isOutOfStock = product.stock === 0;

    return (
        <div className="card">
            <h3>{product.title}</h3>
            <p>₹{product.price}</p>
            <p>{product.category}</p>
            <p className={isOutOfStock ? "out-of-stock" : "in-stock"}>
                {isOutOfStock ? "Out of Stock" : "In Stock"}
            </p>


            <button
                disabled={isOutOfStock}
                onClick={() => dispatch({ type: "ADD", payload: product })}
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
