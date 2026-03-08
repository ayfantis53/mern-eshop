
// project imports
import "./Product.css";
import { useStateValue } from '../../features/StateProvider';

/** ----------------------------------------------------------------------------------------
 * 
 * @param {String} id     Unique identifier for the product (useful for keys in lists).
 * @param {String} title  The name/title of the product.
 * @param {Number} price  The price of the product.
 * @param {Number} rating The star rating of the product (e.g., 4 or 4.5).
 * @param {String} image  The URL/source path for the product image.
 * @returns Product Info
 * ----------------------------------------------------------------------------------------*/
export default function Product({id, title, price, rating, image}) {

  // Destructure 'state' (the current application state) and 'dispatch' (the function used to send actions to the state reducer) from a custom context provider, likely set up using React's useContext and useReducer hooks. This pattern is often used for global state management similar to Redux.
  const [state, dispatch] = useStateValue();

  // Define an event handler function that will be called when the "Add to Basket" button is clicked.
  const addToBasket = () => {
      // Use the dispatch function to send an action object to the reducer.
      // The 'type' property describes the action being performed ("ADD_TO_BASKET").
      // The 'item' property carries the payload (the product details) to be added to the basket state.
      dispatch({ 
        type:"ADD_TO_BASKET",
        item: {
          id:     id,
          image:  image,
          price:  price,
          rating: rating,
        },
      });
  };

  // The component's render function, returning JSX to describe the UI.
  return (
    // The main container div for a single product, using 'key' for list rendering optimization (if this component is used within a map function).
    <div className="product" key={id}>
        {/*  --- TEXT INFO CONTAINER --- */}
        <div className="product__info">
            {/*  --- PRODUCT TITLE --- */}
            <p>{title}</p>
            {/*  --- PRODUCT PRICE --- */}
            <p className="product__price">
                <strong>$ {price}</strong>
            </p>
            {/*  --- PRODUCT RATING --- */}
            <div className="product__rating">
                {/* Generate the star ratings dynamically: create an array of size 'rating', fill it, map over it, and render a star emoji for each item */}
                {Array(rating).fill().map((_, i) => (<p>⭐</p>))}
            </div>
        </div>
        {/*  --- PRODUCT IMAGE --- */}
        <img src={image} alt="" />

        {/*  --- ADD BASKET BUTTON --- */}
        <button onClick={addToBasket}> Add to Basket </button>
    </div>
  );
};