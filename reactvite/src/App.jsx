import React, { useState } from "react";
// import "./index.css";
// import "./Home.jsx";


// function App(){
//   return(
// <div>
//   <Home/>
// </div>

//   )
// }
// export default App;
// import "bootstrap/dist/css/bootstrap.main.css";

// import {useState} from "react";

// function App(){

//   let count=0

//   function increase(){
//   count=count + 1;
// }

//   return(
//     <h1>React + Vite</h1>

//   )
// }
// export default App


//Example 2
// function App(){

// const[Likes,setLikes] = useState(0);

//   function increase(){
//     setLikes(Likes + 1);
//     console.log(Likes);
// }

//   return(
//     <div>
//       <h2>Likes :{Likes}</h2>
//     <button onClick={increase}>❤️</button>
//     </div>
    

//   )
// }

// export default App;

//Example 3

// function App(){

//   const [Show,setShow] = useState(false)

//   return(
//     <div>
//       <input type={Show ? "text" : "password"}name="password" placeholder="Enter the Password"/>


//       <button onClick={ ()=>setShow(!Show)}>Show/Hide</button>


//     </div>
//   )
// }
// export default App;

// 1.Simple counter like increase,decrease and reset

// import { useState } from "react";

// function App(){

// const [count,setcount] = useState(0);


// function increases(){
//   setcount(count+1);
//   console.log(count)
// }

// function decreses(){
//   setcount(count-1);
//   console.log(count)
// }
// function re(){
//   setcount(0);
//   console.log(count)
// }
//   return(
//     <div>Count {count}:
//       <button onClick={increases}>Increase</button><br />
//       <button onClick={decreses}>Decrease</button><br />
//       <button onClick={re}>Reset</button><br />
//     </div>
//   )
// }
// export default App


// 2.Toggle button like changing the color based on the toggle switch
// import { useState } from "react";
// function App(){

// const [theme,setTheme] = useState(0);

// function On(){
// const style={
//   backgroundColor:"white",
//   color:"black"
// }
// }

// function Off(){

//   const style={
//     backgroundColor:"black",
//     color:"white"
//   }
// }


//   return(

// <div>
// <button onClick={On}>ON/OFF</button>

// </div>


//   )
// }

// export default App


// Example for Events in react
//Example 1 : onClick event


function App() {

const [isFollowed , setisFollowed] = useState(false);
  return (


    <div>
      <button onClick={()=> setisFollowed(!isFollowed)}>
        {isFollowed ? "Following" : "Follow"}
      </button>
    </div>
  )
}

export default App




