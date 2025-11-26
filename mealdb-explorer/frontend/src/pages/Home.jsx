import React, { useState } from 'react';
import { api } from '../api';
import MealCard from '../components/MealCard';

const Home = () => {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(''); 

  const searchMeals = async () => {
    if (!query) return;
    try {
      const data = await api.search(query);
      setMeals(data.meals || []);
    } catch (err) {
      console.error('Error searching meals:', err);
    }
  };

  const fetchByCategory = async (category) => {
    if (!category) return; 
    try {
      const data = await api.byCategory(category);
      setMeals(data.meals || []);
    } catch (err) {
      console.error('Error fetching meals by category:', err);
    }
  };

  const getRandomMeal = async () => {
    try {
      const data = await api.random();
      setMeals(data.meals || []);
    } catch (err) {
      console.error('Error fetching random meal:', err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>TheMealDB Explorer</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Search meals..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMeals} style={{ marginLeft: 10 }}>Search</button>
        <button onClick={getRandomMeal} style={{ marginLeft: 10 }}>I'm feeling hungry</button>
      </div>

      {/* Category Dropdown */}
      <select
        value={selectedCategory} // ✅ Bind value to state
        onChange={(e) => setSelectedCategory(e.target.value)} // ✅ Update state on change
        style={{ marginLeft: 10, padding: "6px 10px" }}
      >
        <option value="">Select Category</option>
        <option value="Beef">Beef</option>
        <option value="Breakfast">Breakfast</option>
        <option value="Chicken">Chicken</option>
        <option value="Dessert">Dessert</option>
        <option value="Goat">Goat</option>
        <option value="Lamb">Lamb</option>
        <option value="Miscellaneous">Miscellaneous</option>
        <option value="Pasta">Pasta</option>
        <option value="Pork">Pork</option>
        <option value="Seafood">Seafood</option>
        <option value="Side">Side</option>
        <option value="Starter">Starter</option>
        <option value="Vegan">Vegan</option>
        <option value="Vegetarian">Vegetarian</option>
      </select>

      <button 
        onClick={() => fetchByCategory(selectedCategory)} 
        style={{ marginLeft: 10 }}
      >
        Search by Category
      </button>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
        {meals.map(meal => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default Home;
