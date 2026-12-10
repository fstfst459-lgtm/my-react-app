
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Navbar(){

    const [mode, setmode] = useState(false)
    const [icon, seticon] = useState("🌙")

    useEffect(()=>{
        (mode? document.body.style.background = "black" : document.body.style.background = "white")
        
    }, [mode])

    useEffect(() => {
    document.body.style.color = mode ? "white" : "black"
}, [mode])

    function changeTheme(){
        (mode? (setmode(false) , seticon("🌙")) : (setmode(true) , seticon("☀️")))
    }
    return(
        <>
        <div className="navbar">
            <h1>FST</h1>
            <p onClick={()=> changeTheme()}>{icon}</p>
        </div>

        <div className="bottom">
            <button>HOME</button>
            <button>GAMES</button>
            <button>AI</button>
        </div>
        </>
    )
}

export default Navbar