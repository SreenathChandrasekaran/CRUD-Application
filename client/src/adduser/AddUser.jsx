import React, { useState } from 'react'
import './adduser.css'
import { Link , useNavigate} from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'


function AddUser() {

    const users = {
        name: "",
        email: "",
        address: ""
    }

    const[user,setUser]=useState(users)

    const navigate = useNavigate();

    const inputHandler = (e) =>{
        
        const{name,value}=e.target  
        console.log(name,value)
        setUser({...user,[name]:value})
    }

    const submitForm = async(e)=>{
        e.preventDefault();
        await axios.post("http://localhost:8000/api/user",user)
        .then((response)=>{
            toast.success(response.data.message,{position:"top-right"})
            navigate('/')
        })
        .catch((err)=>{
            console.log(err)
        })
    }
  return (
    <div className='addUser'>
        <Link to='/' type='button' className='btn btn-secondary my-1'><i class="fa-solid fa-backward"></i>Home</Link>
        <h1>Add New User</h1>
        <form className='addUserForm' onSubmit={submitForm}>
            <div className="inputGroup">
                <label htmlFor='name'>Name:</label>
                <input
                type='text'
                id='name'
                onChange={inputHandler}
                name='name'
                autoComplete='off'
                placeholder='Enter Your Name'
                />
            </div>
             <div className="inputGroup">
                <label htmlFor='email'>Email:</label>
                <input
                type='email'
                id='email'
                onChange={inputHandler}
                name='email'
                autoComplete='off'
                placeholder='Enter Your Email'
                />
            </div>
             <div className="inputGroup">
                <label htmlFor='address'>Address:</label>
                <input
                type='text'
                id='address'
                onChange={inputHandler}
                name='address'
                autoComplete='off'
                placeholder='Enter Your Address'
                />
            </div>
            <div className='inputGroup'>
                <button type='submit' className='btn btn-primary'>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default AddUser