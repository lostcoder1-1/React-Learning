import React, { useState } from 'react';

export default function State() {
    const[count, setCount] = useState(0);
    const[name, setName] = useState('');
  return (
    <div>
        <h2>Count: {count}</h2>
        <button onClick = {()=> setCount(count + 1)}>Increase</button>
        <input type='text' onChange={(e)=> {setName(e.target.value)}}></input>
        <h1>Name: {name}</h1>
    </div>
  )
}

