import { memo } from "react";

interface Iprops {
    colorObj: {
        background: string,
        color: string
    }
}

const ColorBox = ({colorObj}: Iprops) => {
  return (
    <div className="flex items-center justify-center w-20 h-20 rounded-md" style={{background: colorObj.background, color: colorObj.color}}>
        <span className="text-white">Box</span>
    </div>
  )
}

export default memo(ColorBox)