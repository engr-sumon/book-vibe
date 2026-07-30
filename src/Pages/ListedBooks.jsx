
import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { ChevronDown } from "lucide-react";

import SingleBook from "../components/SingleBook";
import WishList from "../components/WishList";

const ListedBooks = () => {
  const bookData = useLoaderData();

  const [readList, setReadList] = useState([]);
  const [wishlist, setWishList] = useState([]);
  const [sort, setSort] = useState("");

  useEffect(() => {
    // Read List
    const storedReadList =
      JSON.parse(localStorage.getItem("readList")) || [];

    const myReadList = bookData.filter((book) =>
      storedReadList.includes(book.bookId)
    );

    setReadList(myReadList);

    // Wishlist
    const storedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const myWishlist = bookData.filter((book) =>
      storedWishlist.includes(book.bookId)
    );

    setWishList(myWishlist);
  }, [bookData]);

  const handleSort = (type) => {
    setSort(type);

    const sortedReadList = [...readList];
    const sortedWishList = [...wishlist];

    switch (type) {
      case "ratings":
        sortedReadList.sort((a, b) => b.rating - a.rating);
        sortedWishList.sort((a, b) => b.rating - a.rating);
        break;

      case "pages":
        sortedReadList.sort((a, b) => b.totalPages - a.totalPages);
        sortedWishList.sort((a, b) => b.totalPages - a.totalPages);
        break;

      default:
        break;
    }

    setReadList(sortedReadList);
    setWishList(sortedWishList);
  };

  return (
    <div className="my-10">
      <Tabs>
        {/* Heading */}
        <div className="bg-gray-100 text-center py-8 rounded-2xl mb-6">
          <h1 className="text-3xl font-bold">Books</h1>
        </div>

        {/* Sort Button */}
        <div className="text-center mb-8">
          <details className="dropdown">
            <summary className="btn bg-[#23BE0A] text-white">
              {sort ? sort : "Sort By"} <ChevronDown size={18} />
            </summary>

            <ul className="menu dropdown-content bg-base-100 rounded-box z-[1] w-44 p-2 shadow">
              <li onClick={() => handleSort("ratings")}>
                <a>Rating</a>
              </li>

              <li onClick={() => handleSort("pages")}>
                <a>Number of Pages</a>
              </li>
            </ul>
          </details>
        </div>

        {/* Tabs */}
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        {/* Read Books */}
        <TabPanel>
          <div className="space-y-6 mt-6">
            {readList.map((book) => (
              <SingleBook
                key={book.bookId}
                singleBook={book}
              />
            ))}
          </div>
        </TabPanel>

        {/* Wishlist */}
        <TabPanel>
          <div className="space-y-6 mt-6">
            {wishlist.map((book) => (
              <WishList
                key={book.bookId}
                singleBook={book}
              />
            ))}
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;