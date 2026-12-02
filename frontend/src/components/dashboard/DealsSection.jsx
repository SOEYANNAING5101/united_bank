import { Link } from 'react-router-dom'
import { MoveRight } from 'lucide-react'
const DealsSection = () =>{
    return (
        <div className='mt-4 md:mt-8'>
            <div className='flex items-baseline justify-between'>
                <h2 className="text-lg text-gray-900 font-semibold">Your deals</h2>
                <Link 
                to="/deals"
                className='text-sm text-blue-500 flex items-center gap-1 hover:text-blue-600 transition-all duration-200'>View all <MoveRight size={14}/></Link>
            </div>
            <div>
                {/* step 9c: stat row from dealStats, then needsYou cards */}
            </div>
        </div>
    )
}
export default DealsSection;