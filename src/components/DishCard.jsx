import { useCart } from "../context/CartContext";

const DishCard = ({ dish }) => {
  const { cart, addItem, removeItem } = useCart();
  const count = cart[dish.dish_id] || 0;

  return (
    <>
      <div className="border-b border-gray-300  p-4 flex justify-between">
        <div className="flex-1">
          <div className="flex items-start gap-2">
            <div className={`mt-1 w-4 h-4 border-2 rounded-sm   ${dish.dish_Type === 1 ? 'border-red-600' : 'border-green-600'
              }`}>
              <div className={`w-2 h-2 rounded-full m-0.5  ${dish.dish_Type === 1 ? 'bg-red-600' : 'bg-green-600'
                }`}></div>
            </div>

            <div className="flex-1">
              <h2 className="font-semibold">{dish.dish_name}</h2>
              <p className="text-sm font-semibold mt-1">
                {dish.dish_currency} {dish.dish_price}
              </p>
              <p className="mt-1 text-xs md:text-sm line-clamp-2 text-gray-500">
                {dish.dish_description}
              </p>
              {dish.addonCat?.length > 0 && (
                <p className="text-red-600 text-sm mt-1">
                  Customizations available
                </p>
              )}
              {dish.dish_Availability ? (
                <div className="flex items-center justify-between bg-green-500 rounded-full px-3 py-1 mt-3 shadow-md w-fit">
                  <button
                    onClick={() => removeItem(dish.dish_id)}
                    className="flex items-center justify-center w-7 h-7 text-white text-lg font-bold rounded-full cursor-pointer hover:bg-green-600 transition"
                  >
                    −
                  </button>
                  <span className="text-white font-semibold text-sm w-6 text-center">
                    {count}
                  </span>
                  <button
                    onClick={() => addItem(dish.dish_id)}
                    className="flex items-center justify-center w-7 h-7 text-white text-lg font-bold rounded-full cursor-pointer hover:bg-green-600 transition"
                  >
                    +
                  </button>
                </div>
              ) : (
                <p className="text-red-600 text-sm mt-1">
                  Not available
                </p>
              )
              }
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row  items-center gap-2 md:gap-10 ml-4 text-center">
          <span className="whitespace-nowrap text-xs md:text-sm text-gray-600">
            {dish.dish_calories} calories
          </span>
          <img
            src={dish.dish_image}
            alt={dish.dish_name}
            className="h-20 w-20  rounded-md object-cover md:h-24 md:w-24 cursor-pointer hover:opacity-90 transition-opacity"
            loading="lazy"
          />
        </div>
      </div>
    </>
  );
};

export default DishCard;
