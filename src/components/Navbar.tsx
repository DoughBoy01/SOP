import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { useSOPStore } from '../store/sopStore';

export const Navbar = () => {
  const { currentUser } = useSOPStore();

  return (
    <div className="navbar bg-base-200 border-b border-base-300">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost btn-square lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <a className="text-xl font-bold font-serif">SOP Manager</a>
        </div>
      </div>
      
      <div className="flex-none gap-2">
        <div className="form-control">
          <div className="input-group">
            <input
              type="text"
              placeholder="Search SOPs..."
              className="input input-bordered w-64"
            />
            <button className="btn btn-square">
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <Bell className="h-5 w-5" />
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>
        
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full ring ring-primary ring-offset-2">
              <img alt="avatar" src={currentUser.avatar} />
            </div>
          </div>
          <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-200 rounded-box w-52 border border-base-300">
            <li><a>Profile</a></li>
            <li><a>Settings</a></li>
            <li><a>Logout</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};