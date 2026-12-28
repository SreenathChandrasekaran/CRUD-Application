import React, { useEffect,useState } from 'react'
import './update.css'
import axios from 'axios'
import { useNavigate, Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'


function Update() {

    const users = {
        name: "",
        email: "",
        address: ""
    }

    const[user,setUser]=useState(users)

    const navigate = useNavigate();

    const {id}= useParams();

    const inputHandler = (e) =>{
        
        const{name,value}=e.target  
        console.log(name,value)
        setUser({...user,[name]:value})
    }

    useEffect(()=>{
        axios.get(`http://localhost:8000/api/user/${id}`)
        .then((response)=>{
            setUser(response.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[id])

    const submitForm = async(e)=>{
        e.preventDefault();
        await axios.put(`http://localhost:8000/api/update/user/${id}`,user)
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
        <h1>Update User Details</h1>
        <form className='addUserForm' onSubmit={submitForm}>
            <div className="inputGroup">
                <label htmlFor='name'>Name:</label>
                <input
                type='text'
                id='name'
                onChange={inputHandler}
                name='name'
                value={user.name}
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
                value={user.email}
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
                value={user.address}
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



export default Update