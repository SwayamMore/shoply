
import { ShoppingBag } from "lucide-react";

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2">
      <div className="bg-black text-white p-2 rounded-xl">
        <ShoppingBag size={23} />
      </div>

      <span className="text-2xl font-extrabold tracking-tight text-gray-900">
        SHOP<span className="text-orange-500">LY.</span>
      </span>
    </a>
  );
}

export default Logo;
