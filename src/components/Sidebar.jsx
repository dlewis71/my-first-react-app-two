import React, { useState } from 'react';

function Sidebar() {
  const [backgroundColor, setBackgroundColor] = useState('white'); // Initial white background

  const handleColorChange = (color) => {
    setBackgroundColor(color);
  };

  return (
    <div className="sidebar" style={{ backgroundColor }}>
      <ul>
        {/* Requirement 4: List with three different colors */}
        <li onClick={() => handleColorChange('#c8e6c9')} className="color-option green">Color 1</li>
        <li onClick={() => handleColorChange('#fff9c4')} className="color-option yellow">Color 2</li>
        <li onClick={() => handleColorChange('#ffe0b2')} className="color-option orange">Color 3</li>
      </ul>
    </div>
  );
}

export default Sidebar;