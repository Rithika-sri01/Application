import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Photos() {
 // create a state
 const[photo,setPhoto]=useState([]);
 // create useEffect
 useEffect( ()=>{
  fetch('https://jsonplaceholder.typicode.com/photos')
  .then((response)=> response.json())
  .then((data)=> setPhoto(data))
 } ,[] )

  return (
   <table className='table'>
    <thead>
      <tr>
      <th>ID</th>
      <th>Title</th>
      <th>Url</th>
      <th>ThumbnailUrl</th>
      <th>Action</th>
    </tr>
    </thead>
    <tbody>
      {photo.map((user) =>
       <tr key={user.id}>
        <td>{user.id}</td>
        <td>{user.title}</td>
        <td>{user.url}</td>
        <td>{user.thumbnailUrl}</td>
        <td>
          <Button varient="info">EDIT</Button>
          <Button varient="danger">SUBMIT</Button>
        </td>
      </tr>
    )
      
 }
     
    </tbody>
   </table>
  );
}

export default Photos;