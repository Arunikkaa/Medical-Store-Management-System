// // src/pages/SearchResultsPage.js (You might need to create this file/folder)
// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import ProductCard from '../components/ProductList'; // Assuming you have a ProductCard component
// //import '../styles/; // Or a dedicated search results CSS

// const SearchResultsPage = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const location = useLocation();

//   // Get the search query from the URL's query parameters
//   const searchQuery = new URLSearchParams(location.search).get('query');

//   useEffect(() => {
//     const fetchSearchResults = async () => {
//       if (!searchQuery) {
//         setProducts([]);
//         setLoading(false);
//         return;
//       }

//       setLoading(true);
//       setError(null);
//       try {
//         // Make sure this URL matches your backend API endpoint for search
//         const res = await fetch(`/api/products/search?query=${searchQuery}`);
//         if (!res.ok) {
//           throw new Error(`HTTP error! status: ${res.status}`);
//         }
//         const data = await res.json();
//         setProducts(data);
//       } catch (err) {
//         console.error("Error fetching search results:", err);
//         setError("Failed to load search results. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSearchResults();
//   }, [searchQuery]); // Re-run effect when searchQuery changes

//   if (loading) {
//     return <div className="loading">Loading search results...</div>;
//   }

//   if (error) {
//     return <div className="error-message">{error}</div>;
//   }

//   return (
//     <div className="search-results-container">
//       <h2>Search Results for "{searchQuery}"</h2>
//       {products.length === 0 ? (
//         <p>No products found matching your search.</p>
//       ) : (
//         <div className="product-list">
//           {products.map(product => (
//             <ProductCard key={product._id} product={product} />
//             // Assuming ProductCard component takes a 'product' prop
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SearchResultsPage;