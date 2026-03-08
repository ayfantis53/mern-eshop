// project imports
import './CheckoutProduct.css';
import { useStateValue } from '../../features/StateProvider';


/** ----------------------------------------------------------------------------------------
 * 
 * @returns Product layout in Checkout page
 * ----------------------------------------------------------------------------------------*/
export default function CheckoutProduct({ id, title, price, rating, image }) {
  // Pull the basket state and dispatch function from the data layer (Context API/Redux)
  // [{basket}, dispatch] destructures the state object to get the 'basket' array
  const [{basket}, dispatch] = useStateValue();

  // Function to handle removing the item from the basket
  const removeFromBasket = () => {
      // Dispatch an action to the reducer to update the state
      dispatch({ 
        type: "REMOVE_FROM_BASKET",  // Action type tells the reducer what to do
        id:   id,                    // Payload: Which item to remove
      });
  };

  return (
    <div className='checkoutProduct'>
        {/*  --- PRODUCT IMAGE ---  */}
        <img src={image} alt="" className="checkoutProduct__image" />

        <div className="checkoutProduct__info">
            {/*  --- PRODUCT TITLE ---  */}
            <p className="checkoutProduct__title"> {title} </p>
            {/*  --- PRODUCT PRICE ---  */}
            <p className='checkoutProduct__price'>
                <small> $ </small>
                <strong> {price} </strong>    
            </p>

            {/*  --- RATING STARS - CREATES AN ARRAY OF LENGTH 'RATING' AND FILLS WITH ⭐ ---  */}
            <div className="checkoutProduct__rating">{Array(rating).fill().map((_, i) => (<p>⭐</p>))}</div>

            {/*  --- BUTTON THAT TRIGGERS THE REMOVAL FUNCTION ---  */}
            <button onClick={removeFromBasket}> Remove From Basket </button>
        </div>
    </div>
  );
};