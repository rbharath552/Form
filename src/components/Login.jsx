import React from 'react'
import { useState } from 'react'

const Login = () => {
   const [userData,setUserData]=useState({username:"",userage:"",useremail:""})
    const[update,setUpdate]=useState({username:"",userage:"",useremail:""})

    const HandleChange=(e)=>{
        
       setUserData({...userData,[e.target.name]:e.target.value})

    }
    const HandleSubmit=(e)=>{
        e.preventDefault()
        console.log(userData);
        
        setUpdate(userData)
        


    }

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={HandleSubmit} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">User Form</h1>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            
            onChange={HandleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
           
            onChange={HandleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Age</label>
          <input
            type="number"
            name="age"
            placeholder="Enter your age"
           
            onChange={HandleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
    </div>

  <p>{update.username}</p>
  <p>{update.userage}</p>
  <p>{update.useremail}</p>

   
    </>
  )
}

export default Login
