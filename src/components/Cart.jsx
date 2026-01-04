import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, dispatch } = useCart();

  if (cart.length === 0) return <p>Cart is empty</p>;

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
            <span className="cart-title">{item.title}</span>

            <div className="cart-controls">
            <input
                type="number"
                min="1"
                max={item.stock}
                value={item.qty}
                onChange={e =>
                dispatch({
                    type: "UPDATE_QTY",
                    payload: { id: item.id, qty: Number(e.target.value) }
                })
                }
            />
            <button
                className="remove-btn"
                onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
                >
                Remove
            </button>

            </div>
        </div>
        ))}


      <p>Total Items: {totalItems}</p>
      <p>Total Price: ₹{totalPrice}</p>
    </div>
  );
};

export default Cart;
