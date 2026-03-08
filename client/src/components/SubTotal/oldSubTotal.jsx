// npm installs
import CurrencyFormat from 'react-currency-format';

// project imports
import './SubTotal.css';
import { getBasketTotal } from '../../features/reducer';
import { useStateValue } from '../../features/StateProvider';


/** ----------------------------------------------------------------------------------------
 * 
 * @returns Subtotal of items page
 * ----------------------------------------------------------------------------------------*/
export default function SubTotal() {
  const [{basket}, dispatch] = useStateValue();

  return (
    <div className='Subtotal'>
      <CurrencyFormat 
          // renderText allows custom formatting of the currency result
          renderText = {(value) => (
            <>
              <p>
                {/*  --- ITEM COUNT AND FINAL PRICE ---  */}
                SubTotal ( {basket.length} items ): <strong>${value}</strong>
              </p>
              <small className='subTotal__gift'>
                  <input type="checkbox" /> This Order contains a gift
              </small>
            </>
          )}
          
          decimalScale      = {2}                       // Sets the number of decimal places to 2
          value             = {getBasketTotal(basket)}  // Calculates the total value from the basket array
          displayType       = {"text"}                  // Adds commas for thousands (e.g., 1,000)
          thousandSeparator = {true}
      />
    </div>
  );
};