import { Link } from "react-router-dom";
import Username from "../features/user/Username";
import SearchOrder from "../features/order/SearchOrder";
function Header() {
  return (
    <div className=" flex items-center justify-between border-b border-stone-500  bg-yellow-500 uppercase px-4 py-3 sm-px-6 font-pizza">
      <Link to="/" className="tracking-wide">
        React-fast pizza
      </Link>
      <SearchOrder />

      <Username />
    </div>
  );
}
export default Header;
