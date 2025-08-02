import React from 'react';

const Blog = ({ headline, content, Date, img }) => {
  return (
    <div
      className={`relative rounded-[12px] overflow-hidden max-w-[600px] h-[580px] flex flex-col justify-between'}`}
      style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

      {/* Recently Updated Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-gray-800/70 text-white text-xs px-3 py-1 rounded-full">Recently Updated</span>
      </div>

      {/* Text Content */}
      <div className="relative z-10 p-6 text-white flex flex-col justify-end h-full">
        <h3 className="text-[25px] font-normal">{headline}</h3>
        <p className="mt-2 text-lg leading-snug">{content}</p>

        <div className="flex items-center gap-3 text-sm mt-4 opacity-80">
          <span className='font-Manrope font-light'>{Date}</span>
          <span className="w-1 h-1 bg-white rounded-full"></span>
          <span>5 minutes read</span>
        </div>
      </div>
    </div>
  );
};

export default Blog;
