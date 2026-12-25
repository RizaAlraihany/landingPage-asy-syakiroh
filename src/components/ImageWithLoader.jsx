import { useEffect, useRef, useState } from "react";

export default function ImageWithLoader({
  src,
  alt,
  className = "",
  skeletonClassName = "bg-primary-100/70",
  wrapperClassName = "",
  showSpinner = false,
  onError,
  ...props
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const handleLoad = () => {
    setLoaded(true);
  };

  const handleError = (event) => {
    if (onError) {
      onError(event);
    } else {
      setLoaded(true);
    }
  };

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-0 flex items-center justify-center animate-pulse ${skeletonClassName}`}
        >
          {showSpinner && (
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-current border-t-transparent opacity-60" />
          )}
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={`transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        {...props}
      />
    </div>
  );
}
