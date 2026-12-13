import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


function Home() {

  //it runs only one time when component comes
  const [recipes, setRecipes] = useState([]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const res = await fetch(`${API_URL}/api/recipes`);
        const data = await res.json();
        if (!res.ok) {
          return setError(data.message);
        }
        setRecipes(Array.isArray(data) ? data : []);
        setError("");
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false);
      }

    };
    loadRecipes();
  }, []);






  return (
    <div className='max-w-6xl mx-auto px-6 py-8'>

      <h1 className='mb-5 font-semibold text-2xl'>Home</h1>


      {loading && <p>Loading Recipes...</p>}
      {error && <p>{error}</p>}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

        {recipes.map((r) => (
          <div key={r._id} className='border rounded-lg overflow-hidden hover:shadow-md transition'>
            {r.imageUrl && <img src={r.imageUrl} alt="" className='w-full h-48 object-cover' />}
            <div className='p-4'>
              <h2 className='font-semibold text-lg'>
                <Link to={`/recipes/${r._id}`}>{r.title}</Link>
              </h2>
              {r.cookTime && <p>CookTime: {r.cookTime} min</p>}
              {r.category && <p>{r.category}</p>}
            </div>

          </div>
        ))}



      </div>
    </div>
  )
}

export default Home;