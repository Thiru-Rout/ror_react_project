import { useEffect, useRef } from 'react';

const useEqualHeight = (className) => {
  const elementsRefs = useRef({});

  const setEqualHeight = () => {
    const elements = elementsRefs.current[className] || [];
    let maxHeight = 0;

    elements.forEach((element) => {
      maxHeight = Math.max(maxHeight, element.offsetHeight);
    });

    elements.forEach((element) => {
      element.style.height = `${maxHeight}px`;
    });
  };

  const handleResize = () => {
    if (window.innerWidth > 767) {
      setEqualHeight();
    } else {
      const elements = elementsRefs.current[className] || [];
      elements.forEach((element) => {
        element.style.height = 'auto';
      });
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const setRef = (element) => {
    if (!elementsRefs.current[className]) {
      elementsRefs.current[className] = [];
    }
    if (element) {
      elementsRefs.current[className].push(element);
    }
  };

  return setRef;
};

export default useEqualHeight;
