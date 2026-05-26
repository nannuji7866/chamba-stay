import React from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
const INTER = "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', sans-serif";
interface SearchHeaderProps {
  placeholder?: string;
  onSearchClick?: () => void;
  onFilterClick?: () => void;
  className?: string;
}
export const SearchHeader: React.FC<SearchHeaderProps> = ({
  placeholder = 'Search Chamba stays',
  onSearchClick,
  onFilterClick,
  className = ''
}) => {
  return <div className={`px-5 pt-4 pb-3 sticky top-0 bg-white z-40 ${className}`}>
      {/* Greeting + Location row */}
      <div style={{
      marginBottom: '12px'
    }}>
        <p style={{
        fontFamily: INTER,
        fontSize: '13px',
        fontWeight: 400,
        color: '#8E8E93',
        letterSpacing: '0.1px',
        lineHeight: 1.4,
        margin: 0
      }}>
          Welcome back
        </p>
        <button style={{
        display: 'flex',
        alignItems: 'center',
        gap: '3px',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        marginTop: '1px'
      }}>
          <span style={{
          fontFamily: INTER,
          fontSize: '16px',
          fontWeight: 500,
          color: '#1C1C1E',
          letterSpacing: '-0.1px',
          lineHeight: 1.3
        }}>
            Chamba, Himachal Pradesh
          </span>
          <ChevronDown size={15} strokeWidth={2} style={{
          color: '#1C1C1E',
          flexShrink: 0
        }} />
        </button>
      </div>

      {/* Search bar row */}
      <div className="flex items-center gap-3">
        <button onClick={onSearchClick} className="flex-1 flex items-center gap-3 bg-white border border-gray-200 shadow-sm rounded-full px-4 py-3 text-left transition-all active:scale-[0.98]">
          <Search size={18} className="text-black" />
          <div className="flex flex-col">
            <span style={{
            fontFamily: INTER,
            fontSize: '14px',
            fontWeight: 600,
            color: '#1C1C1E',
            lineHeight: 1.3,
            letterSpacing: '-0.2px'
          }}>
              Where to?
            </span>
            <span style={{
            fontFamily: INTER,
            fontSize: '12px',
            fontWeight: 400,
            color: '#8E8E93',
            lineHeight: 1.4,
            letterSpacing: '0.1px'
          }}>
              {placeholder}
            </span>
          </div>
        </button>

        <button onClick={onFilterClick} className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-full bg-white shadow-sm transition-all active:scale-[0.98]" aria-label="Filter">
          <SlidersHorizontal size={18} className="text-black" />
        </button>
      </div>
    </div>;
};