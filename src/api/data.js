export const getMenuData = async () => {
  try {
    const response = await fetch(
      "https://zartek-task.vercel.app/api/resto-cafe"
    );
    const result = await response.json();
    console.log("menu datas =",result?.data);
    return result?.data;    
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
