import { MapPin, NotepadText, User } from 'lucide-react';


const SingleBook = ({singleBook}) => {


    const {bookName, author, image, rating, publisher,totalPages, yearOfPublishing,category}=singleBook
    return (
        <div className="border border-gray-400 rounded-2xl p-6 w-full flex gap-14 my-6">
              <figure className="bg-gray-200  p-12 rounded-2xl flex justify-center items-center">
                <img className="h-30 mx-auto"
                  src={image}
                  alt="Shoes"
                />
              </figure>
              <div >
                <div>
                  <h1 className="playfair-display font-bold text-2xl truncate">{bookName}</h1>
                  <p className="text-gray-500 mt-4"> By :  {author}</p>
                </div>

                <div className="flex gap-6 my-6 items-center">
                  <button className="bg-gray-100 text-[#23BE0A] rounded-2xl py-2 px-4 text-">Young Adult</button>
                  <button className="bg-gray-100 text-[#23BE0A] rounded-2xl py-2 px-4 ">Young Adult</button>
                  <p className='text-gray-500'><MapPin className='inline' /> Year of Publishing: {yearOfPublishing}</p>
                 
                </div>

                
                <div className="border-b-2  border-gray-300 flex items-center gap-6 mt-4 py-2">
                  <p className="text-gray-500"><User className='inline' /> Publisher: {publisher}</p>
                  <p className="text-gray-500"> <NotepadText className='inline' /> Page: {totalPages}</p>
                  
                </div>

                

                
                <div className=" flex items-center gap-4 mt-4 pt-4">
                  <p className="bg-[#4e9cfc26] text-[#328EFF] py-1 px-3 rounded-xl"> Category: {category}</p>
                  <span className="bg-[#febf6226] text-[#FFAC33] py-1 px-3 rounded-xl">Rating: {rating}</span>
                  <button className="bg-[#23BE0A] text-white py-1 px-3 rounded-xl">View Details</button>

        
    
                </div>
                
          
              </div>
            </div>
    );
};

export default SingleBook;