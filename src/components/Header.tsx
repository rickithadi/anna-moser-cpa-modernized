import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: Array<{ src: string; alt: string }>;
  navigation: Array<{ text: string; href: string }>;
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-1 text-brand-2 shadow-md backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between py-4">
        <div className="flex items-center">
          {logo.map((item, index) => (
            <Link to="/" key={index} className="mr-4">
              <img src={item.src} alt={item.alt} className="h-8" />
            </Link>
          ))}
          <Link to="/" className="text-xl font-bold">
            {siteName}
          </Link>
        </div>

        <nav className="hidden md:block">
          <ul className="flex items-center space-x-4">
            {navigation.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    isActive
                      ? 'text-brand-3 font-medium'
                      : 'hover:text-brand-3 transition-colors'
                  }
                >
                  {item.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <a
            href={`tel:${contactInfo.phone}`}
            className="mr-4 text-brand-3 hover:text-brand-2 transition-colors"
          >
            {contactInfo.phone}
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-brand-3 hover:text-brand-2 transition-colors"
          >
            {contactInfo.email}
          </a>
        </div>

        <button className="block md:hidden btn btn-ghost btn-square">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>

      <div className="absolute inset-x-0 top-full z-40 bg-brand-1 shadow-lg md:hidden">
        <nav className="container mx-auto py-4">
          <ul className="space-y-2">
            {navigation.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    isActive
                      ? 'block px-4 py-2 font-medium text-brand-3'
                      : 'block px-4 py-2 hover:bg-brand-2 hover:text-brand-1 transition-colors'
                  }
                >
                  {item.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;