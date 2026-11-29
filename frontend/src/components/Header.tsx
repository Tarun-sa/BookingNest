import { Link } from "react-router-dom";
import { useAppContext } from "../contexts/AppContext";
import SignOutButton from "./SignOutButton";

const Header = () => {
  const { isLoggedIn } = useAppContext();
  return (
    <div className="bg-blue-800 py-6">
      <div className="container mx-auto flex justify-between">
        <span className="text-white font-bold text-3xl tracking-tight">
          <Link to="/">BookingNest</Link>
        </span>
        <span className="flex items-center gap-5 space-x-2">
          {isLoggedIn ? (
            <>
              <Link
                className="flex text-white text-center hover:text-gray-200 font-medium"
                to="/my-bookings"
              >
                My Bookings
              </Link>
              <Link
                className="flex text-white text-center hover:text-gray-200 font-medium"
                to="/my-hotels"
              >
                My Hotels
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link
              to="/sign-in"
              className="flex items-center justify-center rounded-md bg-white text-blue-500 px-3 font-medium hover:bg-gray-200"
            >
              Sign In
            </Link>
          )}
        </span>
      </div>
    </div>
  );
};

export default Header;
