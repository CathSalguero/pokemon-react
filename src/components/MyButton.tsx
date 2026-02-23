import { useState } from "react"

const MyButton = () => {
  const [count, setCount] = useState(0)
  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setCount(count + 1)}>
      Mi Botón ({count})
    </button>
  )
}

export default MyButton
