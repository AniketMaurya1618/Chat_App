
import useAuthUser from "../hooks/useAuthUser.js";
import { Link, useLocation } from "react-router-dom";
import { BellIcon, LogOutIcon, ShipWheelIcon } from "lucide-react";
import ThemeSelector from "./ThemeSelector.jsx";
import useLogout from "../hooks/useLogout.js";
const Navbar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const isChatPage = location.pathname?.startsWith("/chat")

   const { logoutMutation } = useLogout();
  return (
    <nav className="bg-base-200 border-b border-base-300 stricky top-0 z-30 h-16 flex items-center">
      <div className="container mx-auto px-4 sm:px-6  lg:px-8">
        <div className="flex justify-end  items-center  w-full ">
          {/* LOGO ONLY IN CHAT PAGE */}
          {isChatPage && (
            <div className="pl-5">
              <Link to="/" className="flex items-center gap-2.5">
                <ShipWheelIcon className="size-9 text-primary" />
                <span className="text-3xl  font-semibold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">Streamify </span>
              </Link>
            </div>
          )}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <Link to="/notification" >
              <button className="btn btn-ghost btn-circle">
                <BellIcon className="h-6 w-6 opacity-70 text-base-content" />
              </button>
            </Link>
          </div>
          {/* TODO */}
          <ThemeSelector />
          <div className="avatar ">
            <div className="w-9 rounded-full ">
              <img src={authUser?.profilePic} alt="User Avtar" rel="noreferrer" />
            </div>
          </div>
          {/* Logout Button  */}
          <button className="btn btn-ghost btn-circle" onClick={logoutMutation} >
            <LogOutIcon className="h-6 w-6 opacity-70 text-base-content" />
          </button>
        </div>

      </div>

    </nav>
  )

}
export default Navbar;