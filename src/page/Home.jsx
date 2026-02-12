import { useEffect, useState } from "react";
import { getMenuData } from "../api/data";
import Navbar from "../components/Navbar";
import Category from "../components/Category";
import DishCard from "../components/DishCard";

const Home = () => {
  const [menuData, setMenuData] = useState(null);
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const data = await getMenuData();
      console.log(data);

      setMenuData(data);
      setActiveCategory(
        data?.[0]?.table_menu_list?.[0]?.menu_category
      );
    };
    loadData();
  }, []);

  const categories = menuData?.[0]?.table_menu_list;
  const activeMenu = categories?.find(
    (cart) => cart?.menu_category === activeCategory
  );
  console.log("activeMenu ", activeMenu);
  return (
    <div>
      {!menuData ? (
         <div className="h-screen flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
      </div>
      ) : (
        <>
          <Navbar />
          <Category
            categories={categories}
            active={activeCategory}
            setActive={setActiveCategory}
          />
          <div>
            {activeMenu?.category_dishes?.map((dish) => (
              <DishCard key={dish.dish_id} dish={dish} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
