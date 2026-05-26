import React from 'react';
import { Compass, Search, Map, User } from 'lucide-react';
const INTER = "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', sans-serif";
interface BottomNavProps {
  activeTab?: 'explore' | 'search' | 'trips' | 'profile';
  onTabChange?: (tab: 'explore' | 'search' | 'trips' | 'profile') => void;
}
const NAV_TABS = [{
  id: 'explore' as const,
  label: 'Explore',
  icon: Compass
}, {
  id: 'search' as const,
  label: 'Search',
  icon: Search
}, {
  id: 'trips' as const,
  label: 'Trips',
  icon: Map
}, {
  id: 'profile' as const,
  label: 'Profile',
  icon: User
}];
export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab = 'explore',
  onTabChange
}) => {
  return <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 pb-6 flex justify-between items-center z-50">
      {NAV_TABS.map(({
      id,
      label,
      icon: Icon
    }) => <button key={id} onClick={() => onTabChange?.(id)} className={`flex flex-col items-center gap-1 transition-colors duration-200 ${activeTab === id ? 'text-black' : 'text-gray-400'}`}>
          <Icon size={24} strokeWidth={activeTab === id ? 2 : 1.5} />
          <span style={{
        fontFamily: INTER,
        fontSize: '10px',
        fontWeight: 400,
        lineHeight: 1.4,
        letterSpacing: '0.1px'
      }}>{label}</span>
        </button>)}
    </nav>;
};