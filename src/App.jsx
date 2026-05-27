import { useState } from 'react'
import './App.css'

function App() {
  const[password,setPassword]=useState("");
  const[length,setLength]=useState(8);
  const[uppercase,setUppercase]=useState(true)
  const[lowercase,setLowercase]=useState(true)
  const[number,setNumbers]=useState(true)
  const[symbols,setSymbols]=useState(true)


  const generatePassword=()=>{
    let charset="";
    if(uppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(lowercase) charset +="abcdefghijklmnopqrstuvwxyz";
    if(number) charset += "0123456789";
    if(symbols) charset += "!@#$%^&*()_+=-~`><,./\|";

    let generatedPassword="";
    for ( let i=0;i<=length;i++){
      const randomIndex=Math.floor(Math.random() * charset.length);
      generatedPassword +=charset[randomIndex]
    }
    setPassword(generatedPassword)
  }
    const copyToClipboard =()=>{
      navigator.clipboard.writeText(password);
      alert("Password Copied🌟");
    }

  return (
    <>
     <div className="password-generator">
      <h1>Strong Password Generator</h1>
      <div className="input-group">
        <label htmlFor="num">Password Length:</label>
        <input type="number" name="password" id="num" value={length} onChange={(e)=>setLength(parseInt(e.target.value))} />
      </div>
      <div className="checkbox-group">
        <input type="checkbox" value="" id='upper' checked={uppercase} onChange={(e)=>{setUppercase(e.target.checked)}}/>
        <label htmlFor="upper">Include Uppercase</label>
      </div>
       <div className="checkbox-group">
        <input type="checkbox" value="" id='lower'checked={lowercase} onChange={(e)=>{setLowercase(e.target.checked)}} />
        <label htmlFor="lower">Include Lowercase</label>
      </div>
       <div className="checkbox-group">
        <input type="checkbox" value="" id='number' checked={number} onChange={(e)=>{setNumbers(e.target.checked)}}/>
        <label htmlFor="number">Include Numbers</label>
      </div>
       <div className="checkbox-group">
        <input type="checkbox" value="" id='symbols' checked={symbols} onChange={(e)=>{setSymbols(e.target.checked)}}/>
        <label htmlFor="symbols">Include Symbols</label>
      </div>
      <button className='generate-btn' onClick={generatePassword}>Generate Password</button>
      <div className="generated-password">
      <input type="text" readOnly  value={password}/>
      <button className='copy-btn' onClick={copyToClipboard}>Copy</button>
      </div>
      </div>           
    </>
  )
}

export default App
