import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


function NewRecipe() {

  const navigate = useNavigate();
  const [recipe, setRecipe] = useState({
    title: "", ingredients: "", steps: "", cookTime: "", category: "", imageUrl: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formattedRecipe = {
      ...recipe,
      ingredients: recipe.ingredients
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item !== ""),

      steps: recipe.steps
        .split("\n")
        .map((step) => step.trim())
        .filter((step) => step !== ""),
    };

    try {

      const res = await fetch(`${API_URL}/api/recipes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedRecipe),
      });
      const data = await res.json();
      if (!res.ok) {
        return setError(data.message);
      }
      navigate(`/recipes/${data._id}`);
      setError("");
    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }


  };

  const handleChange = (e) => {
    setRecipe({ ...recipe, [e.target.name]: e.target.value });

  }



  return (
    <div className='max-w-2xl mx-auto px-6 py-8 '>
      <h1 className='text-2xl font-bold mb-6'>New Recipe</h1>


      <div>


        <form onSubmit={handleSubmit} className='flex flex-col gap-4' >
          <div>
            <label className='block font-medium mb-1'>Title</label>
            <input className='w-full border border-gray-300 rounded px-3 py-2' type='text' name='title' value={recipe.title} onChange={handleChange} />
          </div>


          <div>
            <label className='block font-medium mb-1'>Ingredients</label>
            <textarea className='w-full border border-gray-300 rounded px-3 py-2 h-32' name='ingredients' value={recipe.ingredients} onChange={handleChange} />
          </div>


          <div>
            <label className='block font-medium mb-1'>Steps</label>
            <textarea className='w-full border border-gray-300 rounded px-3 py-2 h-32' name='steps' value={recipe.steps} onChange={handleChange} />
          </div>


          <div>
            <label className='block font-medium mb-1'>Cook Time</label>
            <input className='w-full border border-gray-300 rounded px-3 py-2' type='number' name='cookTime' value={recipe.cookTime} onChange={handleChange} />
          </div>


          <div>
            <label className='block font-medium mb-1'>Category</label>
            <input className='w-full border border-gray-300 rounded px-3 py-2' type='text' name='category' value={recipe.category} onChange={handleChange} />
          </div>

          <div>
            <label className='block font-medium mb-1'>Image Url</label>
            <input className='w-full border border-gray-300 rounded px-3 py-2' type='text' name='imageUrl' value={recipe.imageUrl} onChange={handleChange} />

          </div>


          <button type='submit' disabled={loading} className='bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 disabled:opacity-50'>{loading ? "Loading" : "Add Recipe"}</button>


        </form>
        {error && <p className='text-red-600 text-sm' >{error}</p>}

      </div>

    </div>
  )
}

export default NewRecipe