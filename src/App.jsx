import { useState } from 'react'
import './App.css'

export function App() {
  const [arr, setArr] = useState([1, 2, 3, 4, 5])
  const [num, setNum] = useState(0)
  const [color, setColor] = useState(``)


  const push = () => { 
    const number = Math.floor(Math.random() * 1001)
    setArr([...arr, number])
  }

  function changeNum() {
     const x = Math.floor(Math.random() * 101)
    setNum((prev) => prev = x)
   
  }

  function changeColor() {
    let newColor = createColorRGB();
    setColor((prev) => prev = `rgb(${newColor.r}, ${newColor.b}, ${newColor.g})`) 
  }
  
 
  const createColorRGB = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return { r, g, b };
  };
  
 
  return (
    <>
      <h2>task 1</h2>
      <button onClick={push}> push</button>
      <ul>
        {
          arr.map((n, idx) => (<li key={idx}>{n} </li>))
        }
      </ul>


      <h2>task 2</h2>
      <h3>Number: {num}</h3>
      <button onClick={changeNum}> push</button>


      
      <h2>task 3</h2>
      <button onClick={changeColor}> push</button>
      <p style={{ color: color}}>React спрощує створення інтерактивних інтерфейсів. Вам потрібно лише описати, як різні частини інтерфейсу виглядають у кожному стані вашого додатку і React ефективно оновить та відрендерить лише потрібні компоненти, коли ваші дані зміняться. </p>
     
      
      
      
    </>
  )
}

