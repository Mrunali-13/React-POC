import { ShoppingCart, Store } from "lucide-react";
import { useSelector } from "react-redux";

export default function Header({ onCartClick }) {
  const totalItems = useSelector(state =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  return (
    <header className="bg-green-600 text-white sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Store size={32} />
          <h1 className="text-2xl font-bold">Fresh Veggies</h1>
        </div>

        <button
          onClick={onCartClick}
          className="relative bg-white text-green-600 px-5 py-2 rounded-lg font-semibold flex items-center gap-2"
        >
          <ShoppingCart />
          Cart
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
