

// // // src/pages/HomePage.js
// // import React from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import '../styles/homepage.css';

// // const categories = [
// //     { name: 'Skin Care', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Skin' },
// //     { name: 'Cough & Cold', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Cough' },
// //     { name: 'Baby Care', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Baby' },
// //     { name: 'Pain Relief', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Pain' },
// //     { name: 'Heart Care', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Heart' },
// //     { name: 'Diabetes', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Diab' },
// //     { name: 'Eye Care', image: 'https://placehold.co/100x100/e6f7ef/2ecc71?text=Eye' },
// // ];

// // const HomePage = () => {
// //     const navigate = useNavigate();

// //     return (
// //         <div className="homepage">
// //             {/* Hero Banner Section */}
// //             <div className="hero-banner">
// //                 <img
// //                     src="https://okcredit-blog-images-prod.storage.googleapis.com/2021/04/pharmacy-business1--1-.jpg"
// //                     alt="Professional Medical Store"
// //                     className="banner-image"
// //                 />
// //                 <div className="banner-content">
// //                     <h1>Your Health, Our Priority</h1>
// //                     <p>Trusted Medical Products Delivered to Your Doorstep</p>
// //                 </div>
// //             </div>

// //             {/* Shop by Category Section */}
// //             <div className="category-section-container">
// //                 <h2 className="category-title">Shop by Category</h2>
// //                 <div className="categories-grid">
// //                     {categories.map((cat) => (
// //                         <div
// //                             key={cat.name}
// //                             className="category-card"
// //                             onClick={() => navigate(`/category/${cat.name}`)}
// //                         >
// //                             <img src={cat.image} alt={cat.name} />
// //                             <h3>{cat.name}</h3>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>

// //             {/* Prescription Upload Section */}
// //             <div className="prescription-section">
// //                 <h2>Need Prescription Medicines?</h2>
// //                 <p>Upload your valid doctor’s prescription and we’ll process your order securely.</p>
// //                 <button
// //                     className="upload-prescription-btn"
// //                     onClick={() => navigate('/upload-prescription')}
// //                 >
// //                     Upload Prescription
// //                 </button>
// //             </div>
// //         </div>
// //     );
// // };

// // export default HomePage;


// // import React, { useRef } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import '../styles/homepage.css';
// // import {
// //   FaHeartbeat,
// //   FaBaby,
// //   FaEye,
// //   FaSyringe,
// //   FaPills,
// //   FaNotesMedical,
// //   FaSpa,
// //   FaCloudUploadAlt,
// //   FaShieldAlt,
// //   FaTruck,
// //   FaUserMd,
// //   FaWhatsapp
// // } from "react-icons/fa";

// // const categories = [
// //   { name: 'Skin Care', icon: <FaSpa /> },
// //   { name: 'Cough & Cold', icon: <FaSyringe /> },
// //   { name: 'Baby Care', icon: <FaBaby /> },
// //   { name: 'Pain Relief', icon: <FaPills /> },
// //   { name: 'Heart Care', icon: <FaHeartbeat /> },
// //   { name: 'Diabetes', icon: <FaNotesMedical /> },
// //   { name: 'Eye Care', icon: <FaEye /> },
// // ];

// // const HomePage = () => {
// //   const navigate = useNavigate();
// //   const categoryRef = useRef(null);

// //   const scrollToCategories = () => {
// //     if (categoryRef.current) {
// //       categoryRef.current.scrollIntoView({ behavior: 'smooth' });
// //     }
// //   };

// //   return (
// //     <div className="homepage">

// //       {/* Hero Banner */}
// //       <div className="hero-banner">
        
// //         <div className="hero-overlay"></div>
// //         <div className="banner-content">
          
// //           <p>Your trusted partner in healthcare. Access quality medicines, expert consultations, and personalized care – all from the comfort of your home.</p>
// //           <div className="banner-buttons">
// //             <button
// //               className="shop-now-btn"
// //               onClick={scrollToCategories}   // ✅ Scrolls to categories
// //             >
// //               Shop Medicines
// //             </button>
// //             <button
// //               className="upload-prescription-btn"
// //               onClick={() => navigate('/prescription')}   // ✅ Goes to prescription page
// //             >
// //               Upload Prescription
// //             </button>
// //           </div>

// //           {/* Quick Stats */}
// //           <div className="hero-stats">
// //             <div><strong>10,000+</strong><span> Happy Customers</span></div>
// //             <div><strong>5,000+</strong><span> Quality Medicines</span></div>
// //             <div><strong>24/7</strong><span> Expert Support</span></div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Categories */}
// //       <div ref={categoryRef} className="category-section-container">
// //         <h2 className="category-title">Shop by Category</h2>
// //         <p className="category-subtitle">Browse our comprehensive range of healthcare products organized by health needs.</p>
// //         <div className="categories-grid">
// //           {categories.map((cat) => (
// //             <div
// //               key={cat.name}
// //               className="category-card"
// //               onClick={() => navigate(`/category/${cat.name}`)}
// //             >
// //               <div className="category-icon">{cat.icon}</div>
// //               <h3>{cat.name}</h3>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Prescription Upload Section */}
// //       <div className="prescription-section">
// //         <h2>How It Works</h2>
// //         <p>Ordering prescription medicines is simple with Velavaa Medical</p>
// //         <div className="steps-container">
// //           <div className="step-card">
// //             <FaCloudUploadAlt className="step-icon" />
// //             <h3>Upload</h3>
// //             <p>Upload your doctor’s valid prescription securely.</p>
// //           </div>
// //           <div className="step-card">
// //             <FaShieldAlt className="step-icon" />
// //             <h3>Verify</h3>
// //             <p>Our licensed pharmacists verify your prescription.</p>
// //           </div>
// //           <div className="step-card">
// //             <FaTruck className="step-icon" />
// //             <h3>Deliver</h3>
// //             <p>We deliver medicines safely to your doorstep.</p>
// //           </div>
// //         </div>
// //         <button
// //           className="upload-prescription-btn"
// //           onClick={() => navigate('/prescription')}   // ✅ Goes to prescription page
// //         >
// //           Upload Prescription
// //         </button>
// //       </div>

// //       {/* Why Choose Us Section */}
// //       <div className="why-choose">
// //         <h2>Why Choose Velavaa Medical?</h2>
// //         <p className="why-subtitle">We’re committed to providing the highest quality healthcare services with convenience and care.</p>
// //         <div className="why-cards">
// //           <div className="why-card">
// //             <FaCloudUploadAlt className="why-icon" />
// //             <h3>Prescription Upload</h3>
// //             <p>Upload and get personalized medicine recommendations from our pharmacists.</p>
// //           </div>
// //           <div className="why-card">
// //             <FaShieldAlt className="why-icon" />
// //             <h3>Verified Products</h3>
// //             <p>All medicines are sourced from licensed manufacturers, verified for authenticity.</p>
// //           </div>
// //           <div className="why-card">
// //             <FaTruck className="why-icon" />
// //             <h3>Fast Delivery</h3>
// //             <p>Quick and reliable delivery with proper packaging & temperature control.</p>
// //           </div>
// //           <div className="why-card">
// //             <FaUserMd className="why-icon" />
// //             <h3>Expert Consultation</h3>
// //             <p>Get advice from qualified pharmacists and healthcare professionals.</p>
// //           </div>
// //         </div>
// //       </div>

// //       {/* CTA Section */}
// //       <div className="cta-section">
// //         <h2>Ready to Experience Better Healthcare?</h2>
// //         <button
// //           className="shop-now-btn"
// //           onClick={scrollToCategories}   // ✅ Scrolls to categories
// //         >
// //           Start Shopping
// //         </button>
// //       </div>

// //       {/* Floating WhatsApp Button */}
// //       <a
// //         href="https://wa.me/919876543210"
// //         className="whatsapp-float"
// //         target="_blank"
// //         rel="noopener noreferrer"
// //       >
// //         <FaWhatsapp />
// //       </a>

// //     </div>
// //   );
// // };

// // export default HomePage;



// // src/pages/HomePage.js
// import React, { useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../styles/homepage.css';
// import {
//   FaHeartbeat,
//   FaBaby,
//   FaEye,
//   FaSyringe,
//   FaPills,
//   FaNotesMedical,
//   FaSpa,
//   FaCloudUploadAlt,
//   FaShieldAlt,
//   FaTruck,
//   FaUserMd,
//   FaTooth,       // Dental Care
//   FaHandsWash,   // Hygiene
//   FaFirstAid,    // First Aid
//   FaStethoscope, // Devices & Equipment
//   FaBlind,       // Elderly Care
//   FaMale,        // Men’s Health
//   FaFemale,      // Women’s Health
//   FaAppleAlt     // Nutrition & Supplements
// } from "react-icons/fa";

// const categories = [
//   { name: 'Skin Care', icon: <FaSpa /> },
//   { name: 'Cough & Cold', icon: <FaSyringe /> },
//   { name: 'Baby Care', icon: <FaBaby /> },
//   { name: 'Pain Relief', icon: <FaPills /> },
//   { name: 'Heart Care', icon: <FaHeartbeat /> },
//   { name: 'Diabetes', icon: <FaNotesMedical /> },
//   { name: 'Eye Care', icon: <FaEye /> },
//   { name: 'Dental Care', icon: <FaTooth /> },
//   { name: 'Hygiene', icon: <FaHandsWash /> },
//   { name: 'First Aid', icon: <FaFirstAid /> },
//   { name: 'Devices & Equipment', icon: <FaStethoscope /> },
//   { name: 'Elderly Care', icon: <FaBlind /> },
//   { name: 'Men’s Health', icon: <FaMale /> },
//   { name: 'Women’s Health', icon: <FaFemale /> },
//   { name: 'Nutrition & Supplements', icon: <FaAppleAlt /> } // ✅ NEW CATEGORY
// ];

// const HomePage = () => {
//   const navigate = useNavigate();
//   const categoryRef = useRef(null);

//   const scrollToCategories = () => {
//     if (categoryRef.current) {
//       categoryRef.current.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   return (
//     <div className="homepage">

//       {/* Hero Banner */}
//       <div className="hero-banner">
//         <div className="hero-overlay"></div>
//         <div className="banner-content">
//           <p>Your trusted partner in healthcare. Access quality medicines, expert consultations, and personalized care – all from the comfort of your home.</p>
//           <div className="banner-buttons">
//             <button
//               className="shop-now-btn"
//               onClick={scrollToCategories}
//             >
//               Shop Medicines
//             </button>
//             <button
//               className="upload-prescription-btn"
//               onClick={() => navigate('/prescription')}
//             >
//               Upload Prescription
//             </button>
//           </div>

//           {/* Quick Stats */}
//           <div className="hero-stats">
//             <div><strong>10,000+</strong><span> Happy Customers</span></div>
//             <div><strong>5,000+</strong><span> Quality Medicines</span></div>
//             <div><strong>24/7</strong><span> Expert Support</span></div>
//           </div>
//         </div>
//       </div>

//       {/* Categories */}
//       <div ref={categoryRef} className="category-section-container">
//         <h2 className="category-title">Shop by Category</h2>
//         <p className="category-subtitle">Browse our comprehensive range of healthcare products organized by health needs.</p>
//         <div className="categories-grid">
//           {categories.map((cat) => (
//             <div
//               key={cat.name}
//               className="category-card"
//               onClick={() => navigate(`/category/${cat.name}`)}
//             >
//               <div className="category-icon">{cat.icon}</div>
//               <h3>{cat.name}</h3>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Prescription Upload Section */}
//       <div className="prescription-section">
//         <h2>How It Works</h2>
//         <p>Ordering prescription medicines is simple with Velavaa Medical</p>
//         <div className="steps-container">
//           <div className="step-card">
//             <FaCloudUploadAlt className="step-icon" />
//             <h3>Upload</h3>
//             <p>Upload your doctor’s valid prescription securely.</p>
//           </div>
//           <div className="step-card">
//             <FaShieldAlt className="step-icon" />
//             <h3>Verify</h3>
//             <p>Our licensed pharmacists verify your prescription.</p>
//           </div>
//           <div className="step-card">
//             <FaTruck className="step-icon" />
//             <h3>Deliver</h3>
//             <p>We deliver medicines safely to your doorstep.</p>
//           </div>
//         </div>
//         <button
//           className="upload-prescription-btn"
//           onClick={() => navigate('/prescription')}
//         >
//           Upload Prescription
//         </button>
//       </div>

//       {/* Why Choose Us Section */}
//       <div className="why-choose">
//         <h2>Why Choose Velavaa Medical?</h2>
//         <p className="why-subtitle">We’re committed to providing the highest quality healthcare services with convenience and care.</p>
//         <div className="why-cards">
//           <div className="why-card">
//             <FaCloudUploadAlt className="why-icon" />
//             <h3>Prescription Upload</h3>
//             <p>Upload and get personalized medicine recommendations from our pharmacists.</p>
//           </div>
//           <div className="why-card">
//             <FaShieldAlt className="why-icon" />
//             <h3>Verified Products</h3>
//             <p>All medicines are sourced from licensed manufacturers, verified for authenticity.</p>
//           </div>
//           <div className="why-card">
//             <FaTruck className="why-icon" />
//             <h3>Fast Delivery</h3>
//             <p>Quick and reliable delivery with proper packaging & temperature control.</p>
//           </div>
//           <div className="why-card">
//             <FaUserMd className="why-icon" />
//             <h3>Expert Consultation</h3>
//             <p>Get advice from qualified pharmacists and healthcare professionals.</p>
//           </div>
//         </div>
//       </div>

//       {/* CTA Section */}
//       <div className="cta-section">
//         <h2>Ready to Experience Better Healthcare?</h2>
//         <button
//           className="shop-now-btn"
//           onClick={scrollToCategories}
//         >
//           Start Shopping
//         </button>
//       </div>

//     </div>
//   );
// };

// export default HomePage;




// src/pages/HomePage.js
import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/homepage.css';
import {
    FaHeartbeat,
    FaBaby,
    FaEye,
    FaSyringe,
    FaPills,
    FaNotesMedical,
    FaSpa,
    FaCloudUploadAlt,
    FaShieldAlt,
    FaTruck,
    FaUserMd,
    FaTooth,        // Dental Care
    FaHandsWash,    // Hygiene
    FaFirstAid,     // First Aid
    FaStethoscope, // Devices & Equipment
    FaBlind,        // Elderly Care
    FaMale,         // Men’s Health
    FaFemale,       // Women’s Health
    FaAppleAlt      // Nutrition & Supplements
} from "react-icons/fa";

// *** ADD 'export' HERE ***
export const categories = [
    { name: 'Skin Care', icon: <FaSpa /> },
    { name: 'Cough & Cold', icon: <FaSyringe /> },
    { name: 'Baby Care', icon: <FaBaby /> },
    { name: 'Pain Relief', icon: <FaPills /> },
    { name: 'Heart Care', icon: <FaHeartbeat /> },
    { name: 'Diabetes', icon: <FaNotesMedical /> },
    { name: 'Eye Care', icon: <FaEye /> },
    { name: 'Dental Care', icon: <FaTooth /> },
    { name: 'Hygiene', icon: <FaHandsWash /> },
    { name: 'First Aid', icon: <FaFirstAid /> },
    { name: 'Devices & Equipment', icon: <FaStethoscope /> },
    { name: 'Elderly Care', icon: <FaBlind /> },
    { name: 'Men’s Health', icon: <FaMale /> },
    { name: 'Women’s Health', icon: <FaFemale /> },
    { name: 'Nutrition & Supplements', icon: <FaAppleAlt /> }
];

const HomePage = () => {
    const navigate = useNavigate();
    const categoryRef = useRef(null);

    const scrollToCategories = () => {
        if (categoryRef.current) {
            categoryRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="homepage">

            {/* Hero Banner */}
            <div className="hero-banner">
                <div className="hero-overlay"></div>
                <div className="banner-content">
                    <p>Your trusted partner in healthcare. Access quality medicines, expert consultations, and personalized care – all from the comfort of your home.</p>
                    <div className="banner-buttons">
                        <button
                            className="shop-now-btn"
                            onClick={scrollToCategories}
                        >
                            Shop Medicines
                        </button>
                        <button
                            className="upload-prescription-btn"
                            onClick={() => navigate('/prescription')}
                        >
                            Upload Prescription
                        </button>
                    </div>

                    {/* Quick Stats */}
                    <div className="hero-stats">
                        <div><strong>10,000+</strong><span> Happy Customers</span></div>
                        <div><strong>5,000+</strong><span> Quality Medicines</span></div>
                        <div><strong>24/7</strong><span> Expert Support</span></div>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div ref={categoryRef} className="category-section-container">
                <h2 className="category-title">Shop by Category</h2>
                <p className="category-subtitle">Browse our comprehensive range of healthcare products organized by health needs.</p>
                <div className="categories-grid">
                    {categories.map((cat) => (
                        <div
                            key={cat.name}
                            className="category-card"
                            onClick={() => navigate(`/category/${cat.name}`)}
                        >
                            <div className="category-icon">{cat.icon}</div>
                            <h3>{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>

            {/* Prescription Upload Section */}
            <div className="prescription-section">
                <h2>How It Works</h2>
                <p>Ordering prescription medicines is simple with Velavaa Medical</p>
                <div className="steps-container">
                    <div className="step-card">
                        <FaCloudUploadAlt className="step-icon" />
                        <h3>Upload</h3>
                        <p>Upload your doctor’s valid prescription securely.</p>
                    </div>
                    <div className="step-card">
                        <FaShieldAlt className="step-icon" />
                        <h3>Verify</h3>
                        <p>Our licensed pharmacists verify your prescription.</p>
                    </div>
                    <div className="step-card">
                        <FaTruck className="step-icon" />
                        <h3>Deliver</h3>
                        <p>We deliver medicines safely to your doorstep.</p>
                    </div>
                </div>
                <button
                    className="upload-prescription-btn"
                    onClick={() => navigate('/prescription')}
                >
                    Upload Prescription
                </button>
            </div>

            {/* Why Choose Us Section */}
            <div className="why-choose">
                <h2>Why Choose Velavaa Medical?</h2>
                <p className="why-subtitle">We’re committed to providing the highest quality healthcare services with convenience and care.</p>
                <div className="why-cards">
                    <div className="why-card">
                        <FaCloudUploadAlt className="why-icon" />
                        <h3>Prescription Upload</h3>
                        <p>Upload and get personalized medicine recommendations from our pharmacists.</p>
                    </div>
                    <div className="why-card">
                        <FaShieldAlt className="why-icon" />
                        <h3>Verified Products</h3>
                        <p>All medicines are sourced from licensed manufacturers, verified for authenticity.</p>
                    </div>
                    <div className="why-card">
                        <FaTruck className="why-icon" />
                        <h3>Fast Delivery</h3>
                        <p>Quick and reliable delivery with proper packaging & temperature control.</p>
                    </div>
                    <div className="why-card">
                        <FaUserMd className="why-icon" />
                        <h3>Expert Consultation</h3>
                        <p>Get advice from qualified pharmacists and healthcare professionals.</p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="cta-section">
                <h2>Ready to Experience Better Healthcare?</h2>
                <button
                    className="shop-now-btn"
                    onClick={scrollToCategories}
                >
                    Start Shopping
                </button>
            </div>

        </div>
    );
};

export default HomePage;