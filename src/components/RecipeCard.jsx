import React from 'react'
import "./styles/RecipeCard.css"
const RepiceCard = ({recipe,selected}) => {
  return (
    <div className="recipe-card" onClick={()=>selected(recipe)}>
      <img src={recipe.strMealThumb}alt="" />
      <h3>{recipe.strMeal}</h3>
      <p>{recipe.strCategory}</p>
    </div>
  );  
}

export default RepiceCard