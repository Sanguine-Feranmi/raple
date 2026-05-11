import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

function SubmenuPanel({ items, activeItem }) {
  return (
    <div className="absolute left-full top-0 bg-white shadow-lg rounded-xl border border-gray-100 min-w-44 py-1 z-50">
      {items.map(({ id, label }) => (
        <div
          key={id}
          className={`px-4 py-2.5 text-sm cursor-pointer transition-colors rounded-sm ${
            activeItem === id
              ? 'bg-blue-500 text-white'
              : 'text-gray-700 hover:bg-gray-50 hover:text-blue-500'
          }`}
        >
          {label}
        </div>
      ))}
    </div>
  );
}

function DropdownItem({ label, hasSubmenu, submenuItems, activeSubmenuItem, isActive }) {
  const [subOpen, setSubOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => hasSubmenu && setSubOpen(true)}
      onMouseLeave={() => hasSubmenu && setSubOpen(false)}
    >
      <div className={`flex items-center justify-between px-4 py-2.5 text-sm cursor-pointer transition-colors rounded-sm ${
        isActive
          ? 'bg-blue-500 text-white'
          : 'text-gray-700 hover:bg-gray-50 hover:text-blue-500'
      }`}>
        {label}
        {hasSubmenu && (
          <ChevronRight size={14} className={isActive ? 'text-white' : 'text-gray-400'} />
        )}
      </div>
      {hasSubmenu && subOpen && (
        <SubmenuPanel items={submenuItems} activeItem={activeSubmenuItem} />
      )}
    </div>
  );
}

export default function NavDropdown({ items, activeItem, activeSubmenuItem }) {
  return (
    <div className="absolute top-full left-0 mt-0 bg-white rounded-b-xl shadow-lg border border-gray-100 min-w-48 py-1 z-50">
      {items.map((item) => (
        <DropdownItem
          key={item.id}
          {...item}
          isActive={activeItem === item.id}
          activeSubmenuItem={activeSubmenuItem}
        />
      ))}
    </div>
  );
}
