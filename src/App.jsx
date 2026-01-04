import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <CartProvider>
      <h1>E-Commerce UI</h1>
      <ProductList />
      <Cart />
    </CartProvider>
  );
}

export default App;
