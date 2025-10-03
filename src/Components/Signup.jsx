import React, { useState } from 'react'
import './Signup.css'


const Signup = () => {
    const [formData, setFormData] = useState({
        username : "",
        email : "",
        password : "",
    });

    const handleChange = (e) =>{
        setFormData({...formData,[e.target.name]: e.target.value});
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        localStorage.setItem("user", JSON.stringify(formData));
        console.log("Form submitted",formData);
        setFormData({ username: "", email: "", password: "" });
    }


  return (
    <div className = "Signup-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name='username' placeholder='Username' value ={formData.username} onChange={handleChange} required/> 
        <input type ="email" name='email' placeholder = 'Email' value = {formData.email} onChange ={handleChange} required/>
        <input type ="password" name='password' placeholder = 'Password' value = {formData.password} onChange ={handleChange} required/>
        <button type='submit'>Sign Up</button>
      </form>
    </div>
  )
}

export default Signup
