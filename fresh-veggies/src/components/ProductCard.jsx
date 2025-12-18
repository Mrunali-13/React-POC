import { Plus, Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQuantity } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItem = useSelector(state =>
    state.cart.items.find(i => i.id === product.id)
  );

  return (
    <div className="bg-white rounded shadow p-4">
      <div className="text-6xl text-center">{product.image}</div>
      <h3 className="font-bold mt-2">{product.name}</h3>
      <p className="text-green-600 font-bold">₹{product.price}/{product.unit}</p>

      {!cartItem ? (
        <button
          onClick={() => dispatch(addToCart(product))}
          className="mt-3 w-full bg-green-500 text-white py-2 rounded"
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex justify-between mt-3">
          <button
            onClick={() =>
              dispatch(updateQuantity({ id: product.id, quantity: cartItem.quantity - 1 }))
            }
          >
            <Minus />
          </button>
          <span>{cartItem.quantity}</span>
          <button
            onClick={() =>
              dispatch(updateQuantity({ id: product.id, quantity: cartItem.quantity + 1 }))
            }
          >
            <Plus />
          </button>
        </div>
      )}
    </div>
  );
}
