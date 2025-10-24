import { useState } from "react";

function Calculator(){
    const [input, setInput] = useState("")

    const buttons = [
        "7","8","9","/",
        "4","5","6","*",
        "1","2","3","+",
        "-","%","0","00","=",
    ]

    const addValue = (value) => {
        setInput(input + value)
    }

    const clear = () => {
        setInput("")
    }

    const calculateInput = () => {
        try{
            setInput(eval((input).toString()))
        } catch{
            setInput("Error")
        }
    }

    return(
        <div className="flex justify-center items-center">
            <div className="bg-blue-600 dark:bg-gray-800 p-6 rounded-2xl shadow-lg w-80" >
                <input 
                type="text" readOnly value={input}
                className="w-full text-right mb-4 p-3 shadow-sm bg-blue-100 text-black focus:outline-none rounded-lg font-bold text-3xl"
                />
                <div className="grid grid-cols-4 gap-2 text-2xl font-bold text-center mt-5">
                  {buttons.map((btn) => (
                    <buttons 
                     key={btn}
                     onClick={() => {
                        btn === "=" ? calculateInput() : addValue(btn)
                     }}
                     className={`${btn === "=" ? "bg-blue-900 hover:bg-blue-950 col-span-2 text-white p-3 rounded-lg curser-pointer" : "curser-pointer text-black dark:text-white dark:bg-gray-900 hover:dark:bg-gray-700 bg-white hover:bg-gray-300 p-3 rounded-lg"}`}
                    >
                      {btn}
                    </buttons>
                  ))}
                <button
                  onClick={clear}
                  className="col-span-2 bg-white dark:bg-gray-900 text-red-700 p-3 rounded-lg"
                >
                 AC
                </button>

                </div>
            </div>
        </div>
    )
}

export default Calculator;