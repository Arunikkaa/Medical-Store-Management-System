// import './i18n'; // Must be first

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App';
// import { CartProvider } from './context/CartContext';
// import { BrowserRouter as Router } from 'react-router-dom';
// import { I18nextProvider } from 'react-i18next';
// import i18n from './i18n';

// import './styles/navbar.css';
// import './styles/homepage.css';
// import './styles/product.css';
// import './styles/auth.css';
// import './styles/cart.css';

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(
//   <React.StrictMode>
//     <I18nextProvider i18n={i18n}>
//       <CartProvider>
//         <Router>
//           <App />
//         </Router>
//       </CartProvider>
//     </I18nextProvider>
//   </React.StrictMode>
// );



// remove duplicate initialization

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { CartProvider } from './context/CartContext';
import { BrowserRouter as Router } from 'react-router-dom';


import './styles/navbar.css';
import './styles/homepage.css';
import './styles/product.css';
import './styles/auth.css';
import './styles/cart.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <CartProvider>
      <Router>
        <App />
      </Router>
    </CartProvider>
  </React.StrictMode>
);
