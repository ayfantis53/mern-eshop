
// npm installs
import { useState } from 'react';

// project imports
import './Login.css'
import { Link, useNavigate } from "react-router-dom";
import StorefrontIcon        from '@mui/icons-material/Storefront';


/** ----------------------------------------------------------------------------------------
 * 
 * @returns Login page
 * ----------------------------------------------------------------------------------------*/
export default function Login() {
    const history = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const signIn = (email, password) => {
        
    }

    const register = (email, password) => {

    }

    return (
        <div className='login'> 
            {/* --- LOGO AREA --- */}
            <Link to='/' style={{ textDecoration: "none" }}>
                <div className="login__logo">
                    <StorefrontIcon className="login__logoImage" fontSize="large" />
                    <h2 className="login__logoTitle"> eSHOP </h2>
                </div>
            </Link>

            {/* --- SIGN-IN CONTAINER --- */}
            <div className='login__container'>
                <h1> Sign-in </h1>

                <form>
                    <h5> E-mail </h5>
                    <input type='text' value={email} onChange={e => setEmail(e.target.value)} />
                    <h5> Password </h5>
                    <input type='password' value={password} onChange={e => setPassword(e.target.value)} />

                    <button type='submit' className='login__signInButton' onClick={signIn}> Sign In </button>
                </form>

                <p>
                    By signing-in you agree to the eShop Website Conditions of Use & Sale. Please
                    see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.
                </p>

                {/* --- REGISTRATION BUTTON --- */}
                <button className='login__registerButton' onClick={register}> Create your eShop Account </button>
            </div>
        </div>
    );
};