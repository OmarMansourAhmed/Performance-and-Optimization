import { useCallback, useMemo, useState } from "react";
// import Counter from "./components/Counter"
// import Loginform from "./components/Loginform"
import Button from "./components/ui/Button";
import ColorBox from "./components/ColorBox";
import ExpensiveFunction from "./components/ExpensiveFunction";



function App() {
  // console.log(`<App /> rendered`);
  const [counter, setCounter] = useState(0)
  const [background, setBackground] = useState("teal")

  const onIncrease = useCallback(() => {
    setCounter(prev => prev+1)
  },[])

  const toggleBackground = useCallback(() =>{
    setBackground(prev => prev === "teal" ? "purple": "teal")
  },[])

  const memoizedColorObj = useMemo(() =>{
    return {background, color: "white"}
  }, [background])
  

  return (
    <>
      <div className="flex flex-col mt-5">
        <h1 className="font-semibold text-yellow-500 mb-5 text-3xl mx-auto">Performance & Optimization</h1>    
        <div className="flex flex-col items-center w-fit mx-auto">
          <h3>App Counter: {counter}</h3>
          <Button onClick={onIncrease}>Increase App Counter</Button>
          <div className="mt-5 flex flex-col items-center">
            <ColorBox colorObj={memoizedColorObj}/>
            <br />
            <Button onClick={toggleBackground}>Toggle Background</Button>
            <br />
            <ExpensiveFunction />
          </div>
        </div>
        <div>
          
        </div>
      </div>
      
      <div className="flex flex-col mt-5 ">
        {/* <Counter /> */}
        {/* <Loginform /> */}
      </div>
    </>
  )
}

export default App
