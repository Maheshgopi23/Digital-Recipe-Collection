import { RecipeContext } from '../../context/RecipeContext'
import './index.css'
import { useContext, useState } from 'react'

import {useNavigate} from 'react-router'


function AddRecipe(){

    const navigate = useNavigate()

    const {recipesList, addRecipe} = useContext(RecipeContext)
    console.log(recipesList)

    const [errors, setErrors] = useState({})
    const [name, setName] = useState("")
    const [ingredients, setIngredients] = useState("")
    const [instructions, setInstructions] = useState("")
    const [imgurl, setImgUrl] = useState("")
    const [category, setCategory] = useState("")
    const [otherCategory, setOtherCategory] = useState("")

    const categories = [...new Set(recipesList.map(recipe => recipe.category))]

    const handleSubmit = (e) => {
        e.preventDefault()
        const finalCategory = category === "Others" ? otherCategory.trim() : category

        const ingredientsArr = ingredients
            .split(",")
            .map(item => item.trim())
            .filter(item => item !== "")

        const instructionsArr = instructions
            .split("\n")
            .map(step => step.trim())
            .filter(step => step !== "")

        let newErrors = {}
        if(!name.trim()){
            newErrors.name = "Enter recipe name*"
        }
        
        if (ingredientsArr.length === 0) {
            newErrors.ingredients = "Enter ingredients*"
        }

        if (instructionsArr.length === 0) {
            newErrors.instructions = "Enter the instructions*"
        }

        if(!imgurl.trim()){
            newErrors.imgurl = "Enter the image url*"
        }

        if (!finalCategory) {
            newErrors.category = "Select or enter a category*"
        }

        setErrors(newErrors)

        if(Object.keys(newErrors).length > 0){
            return
        }

        addRecipe({
            id : Date.now(),
            recipeName : name.trim(),
            imgUrl : imgurl.trim(),
            category : finalCategory,
            ingredients : ingredientsArr,
            instructions : instructionsArr
        })
        clearForm()
        navigate("/recipes-collection")

    }

    const clearForm = () => {
        setName("")
        setIngredients("")
        setInstructions("")
        setImgUrl("")
        setCategory("")
        setOtherCategory("")
        setErrors({})
    }

    return(
        <>
            <div className="add-recipe">
                <form className='add-recipe-form' onSubmit={handleSubmit}>
                    <h1>Add Recipe</h1>
                    <div className='input-group'>
                        <label>Recipe Name :</label>
                        <input type='text' placeholder='Enter Recipe Name'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        {errors.name && <span className="error">{errors.name}</span>}
                    </div>
                    <div className='input-group'>
                        <label>Category :</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="">Select</option>
                            {categories.map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                            <option value="Others">Others</option>
                        </select>

                        {category === "Others" && (
                            <input
                                className='mt-2'    
                                type='text'
                                placeholder='Enter new category'
                                value={otherCategory}
                                onChange={(e) => setOtherCategory(e.target.value)}
                            />
                        )}

                        {errors.category && <span className="error">{errors.category}</span>}
                    </div>
                    <div className='input-group'>
                        <label>Image URL</label>
                        <input type='text'placeholder='Enter The Image URL'
                            value={imgurl}
                            onChange={(e) => setImgUrl(e.target.value)}
                        />
                        
                        {errors.imgurl && <span>{errors.imgurl}</span>}
                    </div>
                    <div className='input-group'>
                        <label>Ingredients :</label>
                        <textarea
                            placeholder='Enter ingredients separated by commas'
                            value={ingredients}
                            onChange={(e) => setIngredients(e.target.value)}
                        />
                        {errors.ingredients && <span className="error">{errors.ingredients}</span>}
                    </div>
                    <div className="input-group">
                        <label>Instructions :</label>
                        <textarea
                            placeholder='Enter one step per line (press Enter for a new step)'
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                        />
                        {errors.instructions && <span className="error">{errors.instructions}</span>}
                    </div>
                    <div className="form-btns">
                        <button type='submit'>Submit</button>
                        <button type='button' onClick={clearForm}>Cancel</button>
                    </div>
                    
                </form>
            </div>
        </>
    )
}
export default AddRecipe