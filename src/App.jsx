import React, { useState } from 'react'
import datas from './components/data'
import './App.css'


const App = () => {
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [name, setName] = useState("");

  return (
   <div className='hol-container'>
     <div className='top-container'>
       <input type="text" className="input" value={name}
        onChange={(event) => setName(event.target.value)}
         />
        <div className='top-bottom'>
        <input
          type="checkbox"
          onChange={(event) => setOnlyInStock(event.target.checked)}
        />
         <h4>Only show products in stock</h4>
        </div>
      
     </div>
     <div className='bottom-container'>
        <div>
          <h3 className='name'>Fruits</h3>
         {datas.map((data) => {
  if (data.category !== 'Fruits') return null
  if (onlyInStock && !data.stocked) return null
  if (!data.name.toLowerCase().includes(name.trim().toLowerCase())) return null

         return (
    <div key={data.name} className='fg'>
      <span>{data.name}</span>
      <span className={data.stocked ? 'white' : 'red'}>{data.price}</span>
    </div>
  )
         })}
        </div>
        <div>
          <h3 className='name'>Vegetables</h3>
          <div >
                {datas.map((data) => {
  if (data.category !== 'Vegetables') return null
  if (onlyInStock && !data.stocked) return null
  if (!data.name.toLowerCase().includes(name.trim().toLowerCase())) return null

         return (
    <div key={data.name} className='fg'>
      <span >{data.name}</span>
      <span className={data.stocked ? 'white' : 'red'}>{data.price}</span>
    </div>
  )
         })}
          </div>
        </div>

     </div>
  </div>
  )
}

export default App        