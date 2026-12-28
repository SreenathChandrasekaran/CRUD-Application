import React from 'react'
import './user.css'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AddUser from '../adduser/AddUser';
import toast from 'react-hot-toast';


function User() {

    const [users, setUsers] = useState([]);
    
    useEffect(()=>{
        const fetchData = async()=>{
            try {
              const response =  await axios.get('http://localhost:8000/api/users')
              setUsers(response.data)
            } catch (error) {
                console.log("Error While Fetching data",error)
            }
        }
        fetchData();
    },[])

    const deleteUser = async(userId)=>{
        await axios.delete(`http://localhost:8000/api/delete/user/${userId}`)
        .then((response)=>{
            setUsers((prevUser)=>prevUser.filter((user)=>user._id !== userId))
            toast.success(response.data.message,{position:"top-right"})
        })
        
        .catch((err)=>{
            console.log(err)
        })
    }

  return (
    <>
    <div className='navbar'>
        <h3>Crud App using Mern</h3>
        <i class="bi bi-list fs-3"></i>
    </div>
    <div className='userTable'>
        <Link to="/add" type="button" class="btn btn-primary" ><i class="fa-solid fa-user-plus"></i></Link>
        {users.length === 0 ? (
            <div className='noData'>
                <h3>No Data to display</h3>
                <p>Please add New User</p>
            </div>
        ):(
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th scope='col'>S.No</th>
                    <th scope='col'>Name</th>
                    <th scope='col'>Email</th>
                    <th scope='col'>Address</th>
                    <th scope='col'>Actions</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user,index)=>{
                    return(
                        <tr>
                    <td>{index+1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address}</td>
                    <td className='actionButtons'>
                        <Link to={`/update/`+user._id} type="button" class="btn btn-primary"><i class="fa-regular fa-pen-to-square"></i></Link>
                        <button onClick={()=>deleteUser(user._id)}type="button" class="btn btn-danger "><i class="bi bi-trash"></i></button>
                    </td>
                    </tr>
                    )
                })}   
            </tbody>
        </table>
        )}
    </div>
     </>
  )
 
}

export default User