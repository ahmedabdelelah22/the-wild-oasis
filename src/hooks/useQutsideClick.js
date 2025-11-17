import { useRef } from 'react';
import { useEffect } from 'react';

function useOutsideClick(callback) {
    const ref = useRef()
  useEffect(() => {
    function handleClick(e) {
      // If the click is outside the referenced element, trigger the callback
      if (ref.current && !ref.current.contains(e.target)) {
        callback();
      }
    }

    document.addEventListener('mousedown', handleClick , true);
    document.addEventListener('touchstart', handleClick); // For mobile support

    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('touchstart', handleClick);
    };
  }, [callback]);
  return ref;
}

export default useOutsideClick;
