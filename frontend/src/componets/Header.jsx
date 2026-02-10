import { UserButton,SignedIn } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-zinc-900 text-white">
      <nav className="flex gap-6"> <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/product">Products</Link>
      </nav>
     <SignedIn>
  <UserButton afterSignOutUrl="/" />
</SignedIn>

    </header>
  );
};

export default Header;
