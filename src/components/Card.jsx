import React from 'react'


const Card = (props) => {
    console.log(props);
  return (
    <div className='card-container'>
      <div className='card' >
        <img src={props.img} alt="Profile Picture" />
        <h1>Welcome to the react {props.user}!</h1>
        <p>Your Age is {props.age}</p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card
