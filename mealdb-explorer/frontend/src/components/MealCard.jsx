import React from 'react';

const MealCard = ({ meal }) => (
  <div style={{
    width: 200,
    border: '1px solid #ccc',
    padding: 10,
    borderRadius: 5
  }}>
    <img src={meal.strMealThumb} alt={meal.strMeal} width="180" height="180" />
    <h4>{meal.strMeal}</h4>
  </div>
);

export default MealCard;