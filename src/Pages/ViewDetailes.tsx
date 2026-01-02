import { useLocation } from "react-router-dom"
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";

const ViewDetailes = () =>{
const {state} = useLocation();
console.log(state);

if(!state){
    return <p>Something Went Wrong!</p>
}

    return <div className=" ">
        <div className="grid grid-col-1 sm:grid-col-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2">
           <div className="flex-1">
            <img src={state.thumbnail} alt="image" className=""/>
           </div>

           <div className="flex-1">
            <h2>{state.title}</h2>
            <div>
             <HiOutlineCurrencyDollar/> 
             <p>{state.price}</p>
            </div>
            <p>{state.rating} out of 5</p>
            <p>{state.description}</p>

            <div>
            <p>Availability - {state.availabilityStatus}</p>

            <div className="flex">
                <div className="flex items_center justify-center flex-1 bg-amber-300 ">
                 <GoPlus />
                 <p>1</p>
                 <FiMinus />
                </div>
                <div className="flex-1">
                    <button className="bg-green-500 cursor-pointer">Add To Bag</button>
                </div>
            </div>
            </div>
           </div>
           <div className="bg-amber-300 col-span-12">
            <h3 className="text-center">Reviews</h3>
            <ul>
            {state.reviews.map((obj)=>{
               return <li>{obj.comment}</li>
            })}
            </ul>
           </div>
        </div>

    </div>
}

export default ViewDetailes