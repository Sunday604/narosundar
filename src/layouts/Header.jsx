import { Link, NavLink } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import logo from "../image/logo/logo.png";
import { pageLinks } from '../data';
import { useState } from 'react';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-primary flex h-[70px]">
      <div className="flex grow justify-between items-center mr-4 px-8">
        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="Narosundar Logo" className="logo" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:space-x-6">
          <ul className="flex space-x-6">
            {pageLinks.map((link) => {
              const { id, name, path } = link;
              return (
                <li key={id}>
                  <NavLink
                    to={path}
                    className="uppercase text-sm font-semibold text-white
                     hover:text-secondary transition duration-300"
                  >
                    {name}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Free Quote Button */}
      <button className="hidden lg:block uppercase text-white font-bold text-base
       bg-secondary px-5 w-[200px] ms-auto">
        Free Quote
      </button>

      {/* Mobile Menu Button */}
      <button
        className="text-white px-8 cursor-pointer lg:hidden"
        onClick={toggleMenu}
      >
        <FiMenu className="text-2xl" />
      </button>

      {/* Mobile Navigation */}
      <nav
        className={`lg:hidden absolute h-screen top-0 left-0 bg-white transition-all 
          duration-300 w-1/3 py-10 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <ul>
          {pageLinks.map((link) => {
            const { id, path, name } = link;
            return (
              <li key={id} className="mb-4">
                <NavLink
                  to={path}
                  className="text-primary text-sm font-semibold hover:text-secondary transition duration-300 ease-in-out tracking-wide block"
                  onClick={() => setIsOpen(false)} 
                >
                  {name}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export default Header;