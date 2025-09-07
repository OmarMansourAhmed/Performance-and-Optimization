import type { TextareaHTMLAttributes } from "react"

interface Iprops extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = ({...rest}: Iprops) => {
    // console.log(`<Textarea /> rendered`);

    return (
        <textarea className="border[1px] border-gray-400 shadow-md focus:border-indigo-500 focus:outline-none
        focus:ring-1 focus:ring-indigo-500 rounded-md px-3 py-3 text-md w-full" {...rest}/>
    )
}

export default Textarea