import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function RecipeDetail() {

  //effect ke andar jo cheezein istemal hoti hain aur badal sakti hain, wo dependency array mein jati hain. Yahan id effect ke andar use ho raha hai, aur badal sakta hai — isliye wo wahan hai.
  //it runs multiple times as requested
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  

  useEffect(() => {


    const loadRecipesById = async () => {
      try {
        const res = await fetch(`${API_URL}/api/recipes/${id}`);
        const data = await res.json();
        if (!res.ok) {
          return setError(data.message);
        }
        setRecipe(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }

    }
    loadRecipesById();

  }, [id]);

  return (
    <div className='max-w-3xl mx-auto  px-6 py-8'>

      <h1 className='mb-5 font-semibold text-2xl'>Recipe Detail</h1>



      {loading && <p>Loading Recipes...</p>}
      {error && <p>{error}</p>}
      {recipe && (
        <div>
      {    recipe.imageUrl && <img src={recipe.imageUrl} alt={recipe.title} 
                                className='w-full h-64 object-cover rounded-lg mb-6'/>}
          <h2 className='text-3xl font-bold mb-2'>
            {recipe.title}
          </h2>

          <h3 className='pt-4 font-medium mb-1'>Ingredients</h3>
          
          <ul className='list-disc list-inside space-y-1' >
            {recipe.ingredients && recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>

          <h3 className='pt-4 font-medium mb-1'>Steps</h3>
          <ol className='list-decimal list-inside space-y-1'>
            {recipe.steps && recipe.steps.map((stp, i) => (
              <li key={i}>{stp}</li>
            ))

            }
          </ol>


          {recipe.cookTime && <p className='text-sm text-gray-600 mt-5 font-medium' >Cook Time: {recipe.cookTime}min</p>}
          {recipe.category && <p className='text-sm text-gray-600 font-medium' >Category : {recipe.category}</p>}

        </div>

      )

      }
      
      
    </div>
  )
}

export default RecipeDetail;