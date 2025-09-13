import React, { useState, useEffect } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className: string;
  bookTitle: string;
  author: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ src, alt, className, bookTitle, author }) => {
  const [error, setError] = useState(!src);

  useEffect(() => {
    setError(!src);
  }, [src]);

  const handleImageError = () => {
    setError(true);
  };
  
  const FallbackPlaceholder: React.FC = () => {
    return (
        <div className={`${className} bg-slate-100 flex flex-col items-center justify-center p-4 text-center border border-slate-200`}>
            <i className="fa-solid fa-book-open text-4xl text-slate-400 mb-4"></i>
            <p className="text-sm font-bold text-slate-600 leading-tight" title={bookTitle}>{bookTitle}</p>
            <p className="text-xs text-slate-500 mt-1">{author}</p>
            <p className="text-xs text-slate-400 mt-auto pt-2">이미지 준비중</p>
        </div>
    )
  }

  if (error) {
    return <FallbackPlaceholder />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleImageError}
      crossOrigin="anonymous" 
    />
  );
};

export default ImageWithFallback;
