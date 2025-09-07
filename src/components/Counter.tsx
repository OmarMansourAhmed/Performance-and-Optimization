import { memo } from "react";
import Button from "./ui/Button"


const Counter = () => {
    // console.log(`<Counter /> rendered`);

    return (
        <div className="flex flex-col items-center">
            <h3>Counter: 0</h3>
            <div className="flex justify-center mb-10">
                <Button>Increase Counter</Button>
            </div>
        </div>
    )
}

export default memo(Counter)