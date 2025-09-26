import React from 'react';

export default function HeroBanner() {
  return (
    <div className="w-full overflow-hidden mb-6">
      <img
        src="https://via.placeholder.com/1200x400?text=Big+Fashion+Banner" 
        alt="Hero Banner"
        className="w-full h-60 md:h-80 lg:h-96 object-cover"
      />
    </div>
  );
}
