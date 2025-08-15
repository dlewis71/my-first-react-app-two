import React, { useState } from 'react';

function Box({ name, initialColor }) { // Removed imageUrl prop
    const [bgColor, setBgColor] = useState(initialColor);
    
    const style = {
        backgroundColor: bgColor,
    };
    
    // Function to toggle the background color when the button is clicked.
    const toggleColor = () => {
        setBgColor(prev => {
            if (prev === initialColor) {
                return 'orange'; 
            } else {
                return initialColor; // Revert to initial color
            }
        });
    };

    return (
      
        <div className="box" style={style}>
            <p>{name}</p>
            <button onClick={toggleColor}>push me</button>
        </div>
    );
}

export default Box;