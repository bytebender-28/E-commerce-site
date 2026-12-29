
const ImageScroll = () => {

  const images = [
     'https://images.unsplash.com/photo-1558637845-c8b7ead71a3e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/photo-1626593261859-4fe4865d8cb1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/photo-1595835018349-198460e1d309?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_photo-1701693533734-bc279bdd0c80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/photo-1580757468214-c73f7062a5cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* Scroll Container */}
      <div className="flex gap-4 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
        {images.map((src, index) => (
          <div 
            key={index} 
            className="flex shrink-0 w-80 h-48 md:w-96 md:h-64 snap-center overflow-hidden rounded-xl shadow-md"
          >
            <img
              src={src}
              alt={`Scroller item ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageScroll;
