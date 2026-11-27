import './index.css'
import { useNavigate } from 'react-router-dom'

function Recipes({recipe}){

    const navigate = useNavigate()
    
    const onViewDetails = () => {
        navigate(`/recipe/${recipe.id}`)
    }

    return(
        <>
            <div className='card'>                    
                <div className="img-container">
                    <img src={recipe.imgUrl}/>
                </div>
                <h1>{recipe.recipeName}</h1>
                
                <button className='view-btn' onClick={onViewDetails}>View Details</button>
            </div>    
        </>
    )
}

export default Recipes