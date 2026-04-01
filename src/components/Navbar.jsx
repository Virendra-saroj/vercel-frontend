import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Calendar, Users, Inbox } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <nav className="bg-indigo-600 text-white shadow-md mb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
            <Calendar className="w-6 h-6" />
            <span>Schedulr</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link to="/users" className="hover:text-indigo-200 flex items-center"><Users className="w-4 h-4 mr-1"/> Users</Link>
            <Link to="/requests" className="hover:text-indigo-200 flex items-center"><Inbox className="w-4 h-4 mr-1"/> Requests</Link>
            <span className="text-indigo-200">|</span>
            <span>{user.name}</span>
            <button onClick={logout} className="ml-4 flex items-center text-red-300 hover:text-red-100">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
