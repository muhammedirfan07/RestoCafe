
import { useCart } from "../context/CartContext";
import { ArrowLeft } from 'lucide-react';
const Navbar = () => {
  const { totalCount } = useCart();
  return (
    <header className="flex justify-between items-center  p-4 shadow-md">   
     <div className="flex gap-2"> 
      <p className="md:hidden pt-1 cursor-pointer">   <ArrowLeft className="w-5 h-5" /></p>
      <h1 className="text-xl font-bold">UNI Resto Cafe</h1></div>
      <div className="flex gap-3">
        <h2 className="text-sm text-gray-500 font-semibold">My Orders</h2>
        <div className=" relative cursor-pointer"> 🛒
          {totalCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full"> {totalCount} </span>
          )} </div>
      </div>
    </header>
  );
};
export default Navbar;