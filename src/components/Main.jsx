import React from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsList from "./IngredientsList";

export default function Main() {
  const [ingredients, setIngredients] = React.useState(["apple", "banana", "orage"]);
  const [recipeShown, setRecipeShown] = React.useState(false)


  const handleSubmit = (formData) => {
    const newIngredients = formData.get("ingredient")
    setIngredients(prevIngredients => [...prevIngredients, newIngredients])

  };

  function getRecipe() {
    setRecipeShown(prevRecipeShown => !prevRecipeShown)

  }

  return (
    <main>
      <form action={handleSubmit} className="ingredient-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="e.g. 1 cup of sugar"
          aria-label="add Ingredient"
          name="ingredient"

        />
        <button>Add Ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <IngredientsList getRecipe={getRecipe} ingredients={ingredients}/>
      )}
      {recipeShown && (
        <ClaudeRecipe />
      )}


    </main>
  )
}