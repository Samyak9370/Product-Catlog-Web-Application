import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex gap-6 p-4 bg-zinc-900 text-white">
      <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/product">Products</Link>
    </header>
  );
};

export default Header;
