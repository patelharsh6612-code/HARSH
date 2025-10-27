import React from 'react';

const GalleryImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <div className="overflow-hidden rounded-lg shadow-lg group">
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-110"
    />
  </div>
);

const Gallery: React.FC = () => {
  const images = [
    { src: 'https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-b8830113-d343-40f4-8a43-0c3d9dfc29c5.jpg', alt: 'Motor winding process with green insulation paper' },
    { src: 'https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-e70a04da-a201-4997-8c81-817c18a994fd.jpg', alt: 'Large industrial motor before repair' },
    { src: 'https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-764f2dfa-195c-42a1-b43e-c6e88e8947f6.jpg', alt: 'Motor rotor being serviced on a yellow tarp' },
    { src: 'https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-c0062c38-8959-42b7-84a1-b842cd895781.jpg', alt: 'Newly wound motor stator with white protective ties' },
    { src: 'https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-933e142e-158a-4934-bc2c-7b4733e839e1.jpg', alt: 'Technician inspecting motor windings' },
  ];

  return (
    <section id="gallery" className="py-20 bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Work in Action</h2>
          <p className="mt-4 text-lg text-gray-600">A glimpse into the quality and precision we deliver.</p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <GalleryImage key={index} {...image} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;