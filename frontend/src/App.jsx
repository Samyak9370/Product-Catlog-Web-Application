import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route } from "react-router-dom";
import { Bounce, ToastContainer,toast } from "react-toastify";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Header from "./componets/Header";
import Footer from "./componets/Footer";
import { SignedOut, SignedIn } from "@clerk/clerk-react";
import Auth from "./pages/Auth";
function App() {
  return (
    <>
    <SignedOut>
      <Auth/>
    </SignedOut>
    <SignedIn>
    <div className="min-h-screen bg-neutral-800 text-neutral-100">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Product />} />
      </Routes>
      <Footer/>
      <ToastContainer
position="top-right"
autoClose={1000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </div>
    </SignedIn>
    </>
  );
}

export default App;
