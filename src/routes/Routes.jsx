import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import BookDetails from "../components/BookDetails";
import ListedBooks from "../Pages/ListedBooks";




  export const router=createBrowserRouter([

    {
      path:"/",
      Component:Root,
      children :[
        {
          path:"/",
          Component: Home,
          loader:()=>fetch("booksData.json")
        },
        {
          path:"listedbooks",
          Component:ListedBooks
        },
        {
          path:"/details/:id",
          loader:()=>fetch("/public/booksData.json"),
          Component: BookDetails
        }
      ]
    }


  ])