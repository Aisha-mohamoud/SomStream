// import React from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Login from "./Pages/Login";
// // import Home from "./Pages/Home";
// import HeroSection from "./components/HeroSection";
// import Footer from "./components/footer";

// function App() {
//   return (
//     <>
//       <Navbar />

//       <Routes>
//         {/* <Route path="/" element={<Home />} /> */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/" element={<HeroSection />} />
        
//       </Routes>
//       <Footer/>
//     </>
//   );
// }

// export default App;


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/routes";

function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  );
}

export default App;
