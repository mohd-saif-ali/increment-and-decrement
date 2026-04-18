import logo from './logo.svg';
import { useState } from 'react';
import './App.css';

function App() {

  const [count, setCount] = useState(0)


  function decreaseHandler(){
    setCount(count - 1);

  }
  
  function  increaseHandler(){
    setCount(count + 1);

  }
  
  function resetHandler(){
    setCount(0);

  }
  return (
    <div className='w-[100vw] h-[100vh] flex justify-center items-center bg-[#344151] flex-col gap-10'>
         
         <div>
          increase and decrease
         </div>
         <div>
          <button onClick={decreaseHandler}>-</button>
          <div>
            {count}
          </div>
          <button onClick={increaseHandler}>+</button>


         </div>

         <button onClick={resetHandler}>reset</button>

        
    </div>
  );
}

export default App;
