import { useContext, useState } from "react"
import { RecipeContext } from "../../context/RecipeContext"
import Recipes from '../Recipes'
import { Link } from "react-router-dom"

import './index.css'

function RecipeCollection(){

    const {recipesList} = useContext(RecipeContext)
 
    const [input, setInput] = useState("")
    const filteredRecipes = recipesList.filter(recipe => {
        return recipe.recipeName.toLowerCase().includes(input.trim().toLowerCase())
    })

    const renderRecipesList = () => {
        return(
            <div className="recipes-collection">
                <div className="recipes-container">
                    <h1 className="heading">Recipes Collections</h1>
                    <div className="search-container">
                        <input onChange={(e) => setInput(e.target.value)} value={input} type="search" placeholder="search recipe by name..."/>
                        <Link className="add" to="/add-recipe">Add Recipe +</Link>  
                    </div>
                    <div className="cards">
                        {filteredRecipes.map(recipe => {
                            return(<Recipes key={recipe.id} recipe={recipe}/>)
                        })}
                    </div>
                    
                </div>
            </div>
        )
    }

    const renderNoRecipesFoound = () => {
        return(
            <div className="recipes-not-found">
                <h1>No Recipes Found</h1>
                <Link className="add" to="/add-recipe">Add Recipe +</Link>
            </div>
        )
    }

    return(
        <>
            {recipesList.length > 0 ? renderRecipesList() : renderNoRecipesFoound()}
             
        </>
    )
}
export default RecipeCollection