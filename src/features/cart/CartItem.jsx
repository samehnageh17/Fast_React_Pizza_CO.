// import { useDispatch } from "react-redux";
// import Button from "../../ui/Button";
import { useSelector } from "react-redux";
import { formatCurrency } from "../../utils/helpers";
// import { deleteItem } from "./cartSlice";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./updateItemQuantity";
import { getCurrentQunatityByID } from "./cartSlice";
function CartItem({ item }) {
  // const dispatch = useDispatch();

  const { pizzaId, name, quantity, totalPrice } = item;
  const currentQunatity = useSelector(getCurrentQunatityByID(pizzaId));

  return (
    <li className="py-3  sm:felx sm:items-center sm:justify-between">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className=" flex items-center justify-between sm:gap-6">
        <p className="text-sm font-bold">{formatCurrency(totalPrice)}</p>
      </div>
      <UpdateItemQuantity pizzaId={pizzaId} currentQunatity={currentQunatity} />
      <DeleteItem pizzaId={pizzaId} />
    </li>
  );
}

export default CartItem;
