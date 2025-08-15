import React from 'react';
import Box from './Box';
import cool1Image from '../assets/cool1.jpeg'; 

function Body() {
  //background colors for Box
  const boxColor1 = "red"; 
  const boxColor2 = "lime"; 
  const boxColor3 = "coral"; 

  return (
    <main className="body">
      
      {/* Image container */}
      <img
        src={cool1Image} 
        alt="A cool image" 
        className="main-image"
      />
      {/* Rest of your Body component code... */}
      <p>
        My second react app.
      </p>
      
      <div className="squares-container">
        <Box name="square 1" initialColor={boxColor1} />
        <Box name="square 2" initialColor={boxColor2} />
        <Box name="square 3" initialColor={boxColor3} />
      </div>
    </main>
  );
}

export default Body;