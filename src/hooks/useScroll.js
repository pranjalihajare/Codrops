import { useState, useEffect, useCallback } from "react";


const useScroll = () => {
const [scrollY, setScrollY] = useState(0);


const handleScroll = useCallback(() => {
setScrollY(window.scrollY);
}, []);


useEffect(() => {
handleScroll();


window.addEventListener("scroll", handleScroll, { passive: true });
return () => window.removeEventListener("scroll", handleScroll);
}, [handleScroll]);


return scrollY;
};


export default useScroll;