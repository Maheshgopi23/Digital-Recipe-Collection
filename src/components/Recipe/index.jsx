import { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { RecipeContext } from '../../context/RecipeContext'
import './index.css'

function Recipe() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { recipesList, deleteRecipe } = useContext(RecipeContext)

    const recipe = recipesList.find(r => String(r.id) === id)

    if (!recipe) {
        return (
            <div className="single-recipe">
                <h1>Recipe not found</h1>
                <button onClick={() => navigate("/recipes-collection")}>Back to recipes</button>
            </div>
        )
    }

    const handleDelete = () => {
        deleteRecipe(recipe.id)
        navigate("/recipes-collection")
    }

    const handleEdit = () => {
        navigate(`/edit-recipe/${id}`)
    }

    return (
        <div className='single-recipe'>
            <div className="single-recipe-container">
                

                <div className="about-recipe">
                    <h1>{recipe.recipeName}</h1>
                    <div className="recipe-image-container">
                        <img src={recipe.imgUrl} alt={recipe.recipeName} />
                    </div>
                    <p className="category">Category : {recipe.category}</p>
                    <table className="recipe-table">
                        <tbody>
                            <tr>
                                <th>Ingredients :</th>
                                <td>
                                    <ul>
                                        {recipe.ingredients.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <th>Instructions :</th>
                                <td>
                                    <ol>
                                        {recipe.instructions.map((step, index) => (
                                            <li key={index}>{step}</li>
                                        ))}
                                    </ol>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div className="buttons">
                        <button className="edit button" onClick={handleEdit}>Edit</button>
                        <button className="delete button" onClick={handleDelete}>Delete</button>
                    </div>
                </div>
                
                
            </div>
        </div>
    )
}

export default Recipe