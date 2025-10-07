import React, { useState, useCallback,useEffect, useRef } from "react";

function Pass() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);

  const [charAllowed, setcharAllowed] = useState(false);

  const [password, setpassword] = useState("");

  //ref hook
  const passwordRef = useRef(null)

  
let copypass = useCallback (()=>{
  passwordRef.current?.select() //use for selection show to user in ui 
  passwordRef.current?.setSelectionRange(0,999) 
window.navigator.clipboard.writeText(password)
},[password])


  const passwordGenrator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+-=[]{}|;':,.?";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setpassword(pass);
  }, [length, numberAllowed, charAllowed, setpassword]);


  
useEffect(()=>{
  passwordGenrator();
},[length,numberAllowed,charAllowed,passwordGenrator])

  return (
    <>
      <div className="w-full h-[100vh] bg-black ">
        <div className="w-full max-w-md mx-auto bg-white shadow-md rounded-lg px-4 py-2 relative top-10 text-yellow-600">
          <h1 className="text-center my-1 ">Password Genrator</h1>
          <div className="flex shadow rounded-lg overflow-hidden mb-3">
            <input
              placeholder="enter pass"
              type="text"
              value={password}
              className="outline-none border rounded-lg w-full py-1 px-3"
              readOnly
              ref={passwordRef}
            />
            <button onClick={copypass}  className="outline-none bg-blue-800 text-white px-3 py-0.5 shrink-0 ml-0.5 rounded-md ">
              copy
            </button>
          </div>
          {/* seond line */}
          <div className="flex text-sm gap-x-2">
            <div className="flex items-center gap-x-1">
              <input
                type="range"
                min={6}
                max={100}
                value={length}
                className="cursor-pointer"
                onChange={(e) => {
                  setlength(e.target.value);
                }}
              />
              <label> Length : {length} </label>
            </div>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={numberAllowed}
                id="numberInput"
                onChange={() => {
                  setnumberAllowed((pre) => !pre);
                }}
              />
              <label htmlFor="numberInput"> Number </label>
            </div>
            {/* thirst for characters  */}
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={charAllowed}
                id="characterInput"
                onChange={() => {
                  setcharAllowed((pre) => !pre);
                }}
              />
              <label htmlFor="characterInput"> Characters </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pass;
