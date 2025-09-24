import React,{useState} from "react"

function App() {
  const [color, setColor] = useState("olive")

  return (
   <div className="w-full h-screen duration-200" 
    style={{backgroundColor: color}} 
     
     >
      <div className="fixed flex flex-wrap justify-centre bottom-12 inset-x-0 px-2 ">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-5 py2 rounded-xl">
          <button  onClick={()=> setColor("red")}  className="outline-none px-4 pt-1 rounded-full text-white shadow-s"
          style={{backgroundColor:"red",cursor:"pointer"}}>Red</button>

          <button onClick={()=> setColor("blue")}className="outline-none px-4 pt-1 rounded-full text-white shadow-s"
          style={{backgroundColor:"Blue",cursor:"pointer"}}>Blue</button>

          <button onClick={()=> setColor("gray")} className="outline-none px-4 pt-1 rounded-full text-white shadow-s"
          style={{backgroundColor:"Gray",cursor:"pointer"}}>Gray</button>

          <button className="outline-none px-4 pt-1 rounded-full text-white shadow-s"
          style={{backgroundColor:"Orange",cursor:"pointer"}} onClick={()=> setColor("yellow")}>Yellow</button>

          <button className="outline-none px-4 pt-1 rounded-full text-white shadow-s"
          style={{backgroundColor:"green",cursor:"pointer"}}onClick={()=> setColor("green")}>green</button>
        </div>

      </div>

   </div>
  )
}

export default App
