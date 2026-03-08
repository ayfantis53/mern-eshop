// npm installs
import { BrowserRouter as Router, Routes, Route } from 'react-router';

// project imports
import { Home, Login, Checkout } from './pages/__index.js';
import { Header, Footer } from './components/__index.js';


/** ----------------------------------------------------------------------------------------
* 
* @returns Main Component of web app
* ----------------------------------------------------------------------------------------*/
function App() {

  return (
    <div className="App">
        <Router>
            <Header /> 
                <Routes>
                    <Route path='/login'    element={[<Login />]           }/>
                    <Route path="/checkout" element={[<Checkout />]        }/>
                    <Route path="/"         element={[<Home />, <Footer />]}/>
                </Routes>
        </Router>
    </div>
  );
}

export default App;
