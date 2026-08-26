import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import BookDetails from "../components/BookDetails";
import ListedBooks from "../Pages/ListedBooks";
import ReadPages from "../Pages/ReadPages";





  export const router=createBrowserRouter([

    {
      path:"/",
      Component:Root,
      children :[
        {
          path:"/",
          Component: Home,
          loader:()=>fetch("/booksData.json")
        },
        {
          path:"listedbooks",
          Component:ListedBooks,
          loader:()=>fetch("/booksData.json")
        },
        
        {
          path:"readpages",
          Component:ReadPages,
          loader:()=>fetch("/booksData.json")
        },
        {
          path:"/details/:id",
          loader:()=>fetch("/booksData.json"),
          Component: BookDetails
        }
      ]
    }


  ])