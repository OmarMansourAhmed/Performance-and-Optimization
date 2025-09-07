import { memo, type ButtonHTMLAttributes } from "react";

interface Iprops extends ButtonHTMLAttributes<HTMLButtonElement>{
    children?: string
}

const Button = ({children, ...rest}: Iprops) => {
    // console.log(`<Button /> rendered`);
    
    return (
        <button className="w-full bg-indigo-500 p-3 rounded-xl cursor-pointer text-white" {...rest}>{children}</button>
    )
}

export default memo(Button)