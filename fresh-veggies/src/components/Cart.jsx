import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart, updateQuantity } from "../features/cart/cartSlice";
import { Plus, Minus } from "lucide-react";

export default function Cart({ isOpen, onClose }) {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="bg-white w-96 h-full p-4 overflow-y-auto flex flex-col">
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>

        {items.length === 0 && <p>Your cart is empty</p>}

        <div className="flex-1 overflow-y-auto">
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center mb-2 border-b py-2">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>₹{item.price} x {item.quantity}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                  }
                >
                  <Minus size={16} />
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                  }
                >
                  <Plus size={16} />
                </button>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 ml-2"
                >
                  ❌
                </button>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-4 font-bold">Total: ₹{total}</h3>

        {/* Buttons */}
        <div className="mt-4 flex flex-col gap-2">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-800 w-full py-2 rounded"
          >
            Close
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="bg-red-500 text-white w-full py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={() => alert('Next step / Checkout')}
            className="bg-green-600 text-white w-full py-2 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
