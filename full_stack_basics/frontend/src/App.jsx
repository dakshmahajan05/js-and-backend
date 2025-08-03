import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'


function App() {
  const [jokes,setjokes]=useState([])

useEffect(()=>{
  axios.get('/api/jokes')
  .then((response)=>{
    setjokes(response.data) //storing backend data to frontend
  }).catch((err)=>{
    console.log(err)
  }
)
})

  return (
    <>
      <h1>full stack</h1>
      <p>JOKES: {jokes.length}</p>

      {
        // jokes.map((joke,index)=>( 
        //   <div key={joke.id}>
        //     <h3>{joke.title}</h3>
        //     <p>{joke.content}</p>
        //   </div>
        // ))

      jokes.map((joke,index)=>(
        <div key={joke.id}>
          <h3>{joke.title}</h3>
          <p>{joke.content}</p>
        </div>
      ))
      }
    </>
  )
}

export default App
