import {useState} from 'react';

const TempCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white" onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}

export default TempCounter;
