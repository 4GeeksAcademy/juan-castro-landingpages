import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
//import Home from './components/Home';
import Newhome from './components/NewHome';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className='container-fluid ' >
    {/* <Home/> */}
    <Newhome/>

    </div>
  </React.StrictMode>,
)
