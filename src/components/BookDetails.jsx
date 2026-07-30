
import { useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { id } = useParams();
  const bookData = useLoaderData();

  const book = bookData.find((data) => data.bookId == id);

  const {
    bookId,
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    tags,
    publisher,
    yearOfPublishing,
  } = book;



  const storeData = localStorage.getItem("readList");
  const listedBook = storeData ? JSON.parse(storeData) : [];
  const storeWishlist=localStorage.getItem("wishlist");
  const wistListData=storeWishlist? JSON.parse(storeWishlist):[];

  const handleStoreList = (id) => {
    if (listedBook.includes(id)) {
      return alert(" ai id ta add kora ase");
    } else {
      listedBook.push(id);

      localStorage.setItem("readList", JSON.stringify(listedBook));

      alert("you have successfully added");
    }
  };

  // wishlist function

  const handleWishlist=(id)=>{

    if(wistListData.includes(id)){
      return alert(" ai id ta add kora ase");

    }else{
      wistListData.push(id);
      localStorage.setItem("wishlist", JSON.stringify(wistListData));

      alert("you have successfully added");

    }

  }

  return (
    <div className="flex justify-between gap-12 mb-6 ">
      <div className="basis-1/2 bg-gray-200 rounded-2xl">
        <img
          className="w-[425px] h-[564px] mx-auto p-18 "
          src={image}
          alt="book"
        />
      </div>

      <div className="basis-1/2">
        <div>
          <h1 className="text-5xl playfair-display font-bold">{bookName}</h1>
          <p className="text-xl text-gray-600 py-2"> By : {author}</p>
          <p className=" border-t border-b border-gray-300 text-gray-600 py-2">
            
            {publisher}
          </p>
          <p className="text-justify py-2">
            
            <span className="font-bold">Review : </span>
            <span className="text-gray-600">{review}</span>
          </p>
        </div>
        <div className="flex items-center gap-6 border-b border-gray-200 mb-2 pb-2">
            <span>Tags:</span>
            <div className="flex items-center gap-4">
                {tags.map((tag)=><button className=" bg-gray-50 text-[#23BE0A] px-2 rounded-2xl">{tag}</button>)}
            </div>
        </div>
        <div>
          <table className="border-separate border-spacing-y-1">
            
              <tr>
                <td className="text-gray-500 pr-10">Number of Pages:</td>
                <td>{totalPages}</td>
              </tr>
              <tr>
                <td className="text-gray-500">Publisher:</td>
                <td>{publisher}</td>
              </tr>
              <tr>
                <td className="text-gray-500">Year of Publishing:</td>
                <td>{yearOfPublishing}</td>
              </tr>
              <tr>
                <td className="text-gray-500">Rating:</td>
                <td>{rating}</td>
              </tr>
            
          </table>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => handleStoreList(bookId)} className="btn text-white bg-[#23BE0A]">
            Mark as Read
          </button>
          <button onClick={()=>handleWishlist(bookId)} className="btn text-white bg-[#23BE0A]">Add to Wishilist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
