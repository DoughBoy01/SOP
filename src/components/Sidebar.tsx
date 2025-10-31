import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  Settings, 
  BarChart2, 
  FolderPlus,
  Menu,
  ChevronLeft,
  Search
} from 'lucide-react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { icon: BarChart2, label: 'Dashboard', path: '/' },
  { icon: BookOpen, label: 'SOPs', path: '/sops' },
  { icon: FolderPlus, label: 'Create SOP', path: '/create-sop' },
  { icon: Users, label: 'Team', path: '/team' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export const Sidebar = () => {
  const [expanded, setExpanded] = React.useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className={`
      h-screen fixed left-0 top-0 z-40
      bg-base-200 border-r border-base-300
      transition-all duration-300 ease-in-out
      ${expanded ? 'w-64' : 'w-20'}
    `}>
      <div className="flex flex-col h-full">
        <div className="h-16 flex items-center justify-between px-4 border-b border-base-300">
          {expanded ? (
            <>
              <span 
                onClick={() => navigate('/')}
                className="text-xl font-serif font-bold cursor-pointer"
              >
                SOP Manager
              </span>
              <button 
                onClick={() => setExpanded(false)}
                className="btn btn-ghost btn-square btn-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </>
          ) : (
            <button 
              onClick={() => setExpanded(true)}
              className="btn btn-ghost btn-square btn-sm mx-auto"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
        </div>

        {expanded && (
          <div className="px-4 py-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="input input-bordered w-full pl-10"
              />
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50" />
            </div>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 
                hover:bg-base-300 transition-colors
                ${location.pathname === item.path ? 'bg-primary/10 text-primary' : ''}
                ${expanded ? 'justify-start' : 'justify-center'}
              `}
            >
              <item.icon className="h-5 w-5" />
              {expanded && <span className="font-serif">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-base-300">
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="w-10 rounded-full ring ring-primary ring-offset-2">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces" alt="User" />
              </div>
            </div>
            {expanded && (
              <div className="flex-1 min-w-0">
                <p className="font-serif font-medium truncate">John Doe</p>
                <p className="text-sm text-base-content/70 truncate">john@example.com</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};