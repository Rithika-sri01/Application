//import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Comments() {
 // create a state
 const[comments,setComments]=useState([]);
 // create useEffect
 useEffect( ()=>{
  fetch('https://jsonplaceholder.typicode.com/comments')
  .then((response)=> response.json())
  .then((data)=> setComments(data))
 } ,[] )

  return (
   <table className='table'>
    <thead>
      <tr>
      <th>ID</th>
      <th>NAME</th>
      <th>EMAIL</th>
      <th>Body</th>
      <th>Action</th>
    </tr>
    </thead>
    <tbody>
      {comments.map((user) =>
       <tr key={user.id}>
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.body}</td>
       
      </tr>
    )
      
 }
     
    </tbody>
   </table>
  );
}

export default Comments;