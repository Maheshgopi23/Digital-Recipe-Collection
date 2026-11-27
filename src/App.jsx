import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from './components/Header'
import AddRecipe from "./components/AddRecipe"
import Home from "./components/Home"
import RecipesCollection from "./components/RecipeCollections"
import { RecipeContext } from "./context/RecipeContext"
import Recipe from "./components/Recipe"
import EditRecipe from "./components/EditRecipe"


import { useState } from "react"




function App(){

  const [recipesList, setRecipesList] = useState(
    [
    {
      id: Date.now(),
      recipeName: "Chiken",
      category: "efn",
      imgUrl: "https://i.pinimg.com/1200x/75/25/c2/7525c28b815e93b8f4ad4a3bb889090e.jpg",
      ingredients: ["ksjdvnk", "ajsdosnl"],
      instructions: ["dsnll", "ddfhwkehn"]
    }
  ]
  )

  
  const addRecipe = (newRecipe) => {
    setRecipesList((prevList) => [...prevList, newRecipe])
  }

  const deleteRecipe = (id) => {
    setRecipesList((prevList) => prevList.filter((prev) => prev.id !== id))
  }  

  const updateRecipe = (updatedRecipe) => {
    setRecipesList(prevList =>
      prevList.map(r => r.id === updatedRecipe.id ? updatedRecipe : r)
    )
  }

  return(
    <>
      <RecipeContext.Provider value={{recipesList, addRecipe, deleteRecipe, updateRecipe}}>
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />}/>
                <Route path="/add-recipe" element={<AddRecipe />}/>
                <Route path="/edit-recipe/:id" element={<EditRecipe />} />
                <Route path="/recipes-collection" element={<RecipesCollection />} />
                <Route path="/recipe/:id" element={<Recipe />}/>
            </Routes>
        </BrowserRouter>
      </RecipeContext.Provider>
    </>
  )
}
export default App