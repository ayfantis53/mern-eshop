// project imports
import './SubTotal.css';
import { getBasketTotal } from '../../features/reducer';
import { useStateValue  } from '../../features/StateProvider';


/** ----------------------------------------------------------------------------------------
 * 
 * @returns Subtotal of items page
 * ----------------------------------------------------------------------------------------*/
export default function SubTotal() {
  const [{basket}, dispatch] = useStateValue();

  const formattedUSD = getBasketTotal(basket).toLocaleString("en-US", {
    style:    "currency",
    currency: "USD"
  });

  return (
    <div className='Subtotal'>
      <p>
        {/*  --- ITEM COUNT AND FINAL PRICE ---  */}
        SubTotal ({basket.length} items): <strong> {formattedUSD} </strong>
      </p>
      <small className='subTotal__gift'>
          <input type="checkbox" /> This Order contains a gift
      </small>
    </div>
  );
};