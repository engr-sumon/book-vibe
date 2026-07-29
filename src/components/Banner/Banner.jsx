
import bookHero from "../../assets/book-hero.png";

const Banner = () => {
    return (
        <div  className="flex flex-row justify-between items-center bg-gray-100 my-2 px-38 py-20 rounded-3xl">

            <div className="flex flex-col gap-12">
                <h1 className="text-6xl font-bold playfair-display leading-17">Books to freshen up <br /> your bookshelf</h1>
                <button className='btn bg-[#23BE0A] text-white w-48 p-6 font-bold text-xl'>View The List</button>
            </div>

            
             <img className="w-90" src={bookHero} />
           

            
        </div>
    );
};

export default Banner;