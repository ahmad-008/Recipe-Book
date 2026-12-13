import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className='border-b' >
            
            <div className='max-w-6xl mx-auto flex justify-between items-center px-6 py-4 '>
                <span className='text-xl font-bold' >Recipe Book</span>

            <div className='flex gap-4'>
                <Link to='/' className='hover:underline'>Home</Link>
                <Link to='/new' className='hover:underline'>New Recipe</Link>

            </div>

            </div>
            


        </div>
    )
}

export default Navbar