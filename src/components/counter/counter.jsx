import { useEffect, useRef, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [clicks, setClicks] = useState(0);
  const timerRef = useRef(null);

  const handleClick = () => {
    setClicks(prev => prev + 1);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setClicks(0);
    }, 1000);
  };

  useEffect(() => {
    if (clicks === 3) {
      setCount(prev => prev + 1);
      setClicks(0);
      clearTimeout(timerRef.current);
    }
  }, [clicks]);

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}

export default Counter;
