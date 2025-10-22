import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
      <Card user='Sarthak' age={18} img="https://i.pinimg.com/736x/64/36/d8/6436d81194d91add48cdfe6a9ce11554.jpg"/>
      <Card user='Sudip' age={35} img="https://i.pinimg.com/1200x/f9/7b/3e/f97b3ec5767eb2c10017b38731fb3793.jpg"/>
    </>
  )
}

export default App
