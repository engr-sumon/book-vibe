import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";

const Book = ({ book }) => {
  const { bookName, author, image, rating, publisher,bookId} = book;

  return (
    <Link to={`/details/${bookId}`}>
    <div className="card   border border-gray-400 p-6 w-full">
      <figure className="bg-gray-200 w-full py-8 mx-auto rounded-2xl">
        <img className="h-30 mx-auto"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div >
        <div className="flex gap-6 my-6">
          <button className="bg-gray-100 text-[#23BE0A] rounded-2xl py-2 px-4 text-">Young Adult</button>
          <button className="bg-gray-100 text-[#23BE0A] rounded-2xl py-2 px-4 ">Young Adult</button>
         
        </div>
        <div>
          <h1 className="playfair-display font-bold text-2xl truncate">{bookName}</h1>
          <p className="text-gray-500 mt-4"> By :  {author}</p>
        </div>
        <div className="border-t-2 border-dashed border-gray-300 flex items-center justify-between mt-4 pt-4">
          <p className="text-gray-500">{publisher}</p>
          <div className="flex gap-4 items-center text-gray-600">
            <span>{rating}</span>
            <FaRegStarHalfStroke />

          </div>
        </div>
        
  
      </div>
    </div>
    </Link>
  );
};

export default Book;
