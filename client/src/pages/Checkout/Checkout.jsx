// project imports
import './Checkout.css';
import { CheckoutProduct } from '../__index.js';
import { SubTotal }        from '../../components/__index.js';
import { useStateValue }   from "../../features/StateProvider";




/** ----------------------------------------------------------------------------------------
 * 
 * @returns Checkout page for paying for all items selected
 * ----------------------------------------------------------------------------------------*/
export default function Checkout() {

    const [{basket}, dispatch] = useStateValue();

    return (
        <div className='checkout'>
            <div className="checkout__left">
                <img src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg" alt="" className="checkout__ad" />
                <div>
                    {/** --- ALL ITEMS IN BASKET --- */}
                    <h2 className="checkout__title"> Your Shopping Basket </h2>
                    {basket.map(item => (
                            <CheckoutProduct 
                                id = {item.id}
                                title = {item.title}
                                image = {item.image}
                                price = {item.price}
                                rating = {item.rating}
                            />
                        ))}
                </div>
            </div>
            {/** --- TOTAL COST OF ALL ITEMS --- */}
            <div className="checkout__right">
                <SubTotal />
            </div>
        </div>
    );
};