import { NavLink } from "react-router";

const Navbar = () => {

    const link=<>
    <NavLink to={"/"}>Home</NavLink>
    <NavLink to={"/listedbooks"}>Listed Books</NavLink>
    <NavLink to={"/readpages"}>Pages to Read</NavLink>
    
    </>
  return (

    <div className="flex justify-between items-center py-12">

        <div>
            <h1 className="font-bold text-3xl">Book Vibe</h1>
            </div>
        <div className="flex items-center gap-8  text-xl text-gray-600">
            {link}

        </div>
        <div className="flex items-center gap-4 font-semibold text-xl">
            <button className="btn bg-[#23BE0A] text-white">Sign In </button>
            <button className="btn bg-[#59C6D2] text-white">Sign Up </button>
        </div>
    </div>
    
  );
};

export default Navbar;
