import { useState } from "react";


function App() {
    const [message, setMessage] = useState('Hello World!')
    const reverseMessage = () => {
        setMessage(message.split('').reverse().join(''))
    }
    const notify = (e) => {
        e.preventDefault();
        alert('navigation was prevented.')
    };
    return ( 
    <div className = "App" >
        <h1 > { message } </h1> 
        <button style = {{ display: 'block', marginBottom: '1em' } }onClick = { reverseMessage } > Reverse Message </button> 
        <button style = {{ display: 'block', marginBottom: "1em" } }onClick = {() => setMessage(message + '!') } > Append "!" </button> 
        <a href = "https://ja.react.dev/versions"onClick = { notify } > A link with e.preventDefault() </a> 
    </div>
    );
}


export default App;