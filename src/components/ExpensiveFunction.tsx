import { useMemo, useState } from "react";
import Input from "./ui/Input"


const ExpensiveFunction = () => {
    const [val, setVal] = useState('')



    const memoizExpensiveFunc = useMemo(() => {
        let total = 0;
        for(let i=0; i<1_000_000; ++i){
            total += i;
        }

        return total;
    },[])
    // const total = expensiveFunc();

    return (
        <div className="flex flex-col items-center">
            <Input value={val} onChange={e => setVal(e.target.value)} />
            <h3>Total: {memoizExpensiveFunc}</h3>
        </div>
    )
}

export default ExpensiveFunction