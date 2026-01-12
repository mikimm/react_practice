import { useState } from "react";
import './App.css'
function App() {
    const message = "Hello World!";
    const [isRed,setRed] = useState('red')
    const [color,setColor] = useState('green')

    const toggleRed=() =>{setRed(isRed ? !isRed:'red')}
    const toggleColor=() =>{setColor( color === 'green' ? 'blue' : 'green')}
    return ( 
    <>
        <p id={message}> This should be red...but click me to toggle it. </p> 
        <p class={isRed} onClick={toggleRed}>
            This should be green, and should toggle between green and blue on click.
        </p>
        <p style={{ color: color }} onClick={toggleColor}>
            This should be green, and should toggle between green and blue on click.
        </p>
    </>
    );
}

export default App;