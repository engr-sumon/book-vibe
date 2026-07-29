import React, { Suspense, useEffect, useState } from 'react';
import Book from './Book';

const Books = ({data}) => {

    const [books, setBooks]=useState([]);

    // useEffect(()=>{

    //     fetch("booksData.json")
    //     .then((res)=>res.json())
    //     .then((data)=>setBooks(data))
    // },[])



// const bookPromise=fetch("booksData.json").then((res)=>res.json())

    return (
        <div>
            <h1 className='font-bold text-5xl text-center py-6 playfair-display'>Books</h1>
                <Suspense fallback={<h1>Loading ......</h1>} >
            <div className='grid grid-cols-3 gap-6  mb-6'>
                {data.map((book)=><Book book={book} key={book.bookId}></Book>)}
            </div>
               </Suspense>
        </div>
    );
};

export default Books;