import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Cart', path: '/cart' },
    { name: 'Checkout', path: '/checkout' },
  ]
  return (
    <>
      <nav className="bg-gray-900 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="md:flex space-x-4">
            { links.map((link) => (
              <Link
                key={ link.name }
                to={ link.path }
                className={`text-gray-300 hover:text-white px-3 py-2 rounded hover:bg-gray-700 transition-all duration-200 ${location.pathname === link.path ? 'bg-gray-700' : '' }`}
              >
                { link.name }
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar;