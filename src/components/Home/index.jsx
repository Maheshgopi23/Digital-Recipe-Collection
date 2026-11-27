import './index.css'
import { useNavigate } from 'react-router-dom'

import recipe1 from '../../assets/recipe1.jpg'
import recipe2 from '../../assets/recipe2.jpg'
import recipe3 from '../../assets/recipe3.jpg'

function Home() {
    const navigate = useNavigate()

    return (
        <div className="home">
            <div className="left">
                <p className="sub-heading">Digital</p>
                <h1 className="main-heading">Recipe Collection</h1>
                <p className="sub-content">Save, organize and rediscover the dishes you love.</p>
                <button className="explore-button" onClick={() => navigate("/recipes-collection")}>
                    Explore Recipes
                </button>
            </div>

            <div className="right">
                <div className="images-container">
                    <img className="recipe-img" src={recipe1} alt="recipe1" />
                    <img className="recipe-img" src={recipe2} alt="recipe2" />
                    <img className="recipe-img" src={recipe3} alt="recipe3" />
                </div>
            </div>
        </div>
    )
}

export default Home