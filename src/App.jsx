import { useState, useEffect } from "react";
import MenuList from "./components/MenuList";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar los datos");
        return res.json();
      })
      .then((data) => {
        // Normalizamos datos y agregamos precios aleatorios
        const meals = data.meals.map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          thumb: meal.strMealThumb,
          price: (Math.random() * 20 + 5).toFixed(2), // precios entre 5 y 25
        }));
        setItems(meals);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="app-container">
      <h1>Menú del Restaurante</h1>
      <MenuList items={items} />
    </div>
  );
}

export default App;