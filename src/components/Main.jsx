import React from "react";
import Recipe from "./Recipe";
import IngredientsList from "./IngredientsList";
import { getRecipeFromMistral } from "../../ai";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("")


  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient")
    setIngredients(prevIngredients => [...prevIngredients, newIngredient])
  }

  async function getRecipe() {
    const recipeMarkdown = await getRecipeFromMistral(ingredients)
    setRecipe(recipeMarkdown)

  }

  return (
    <main>
      <form action={addIngredient} className="ingredient-form">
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
      {recipe && (
        <Recipe recipe={recipe} />
      )}


    </main>
  )
}