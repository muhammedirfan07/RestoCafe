const Category = ({ categories, active, setActive }) => {
  return (
    <div className="flex overflow-x-auto border-b border-gray-300 h-15">
      {categories?.map((cat, index) => (
        <button
          key={index}
          onClick={() => setActive(cat.menu_category)}
          className={`px-4 cursor-pointer py-2 whitespace-nowrap ${
            active === cat.menu_category
              ? "border-b-2 border-red-500 text-red-500"
              : ""
          }`}
        >
          {cat.menu_category}
        </button>
      ))}
    </div>
  );
};

export default Category;
