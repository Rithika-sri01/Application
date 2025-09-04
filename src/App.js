import 'bootstrap/dist/css/bootstrap.min.css';
import { Button} from 'react-bootstrap';
import { useEffect, useState } from 'react';
import './App.css';
function App() {
 const[users,setUsers]=useState([]);
 
 const[newName,setNewName]= useState("");
 const[newEmail,setNewEmail]=useState("");
 const[newWebsite,setNewWebsite]=useState("");
// const[newCity,setNewCity]=useState("");
// const[newStreet,setNewStreet]=useState("");
const[editingId,setEditingId]=useState(null);
 useEffect( ()=>{
  fetch('https://jsonplaceholder.typicode.com/users')
  .then((response)=> response.json())
  .then((data)=> setUsers(data))
 } ,[] )
 function addUser(){
 const name = newName.trim();
 const email=newEmail.trim();
 const website= newWebsite.trim();
 if(name && email && website){
  fetch('https://jsonplaceholder.typicode.com/users',
    {
      method :"POST",
      body:JSON.stringify(
        {
          name,
          email,
          website,
          
        },),
        headers:{
          "Content-Type":"application/json ; charset=utf-8"
        }
    })
  .then((response)=> response.json())
  .then(data=>{ 
    setUsers([...users,data]);
   alert("user added successfully");

   setNewName("");
   setNewEmail("");
   setNewWebsite("");   
 })
 }
 }
 function startEdit(user){
     setEditingId(user.id);
     setNewName(user.name||"");
     setNewEmail(user.email||"");
    setNewWebsite(user.website||"")
   }

  //Update(PUT)
  function UpdateUser(){
    const name= newName.trim();
    const email=newEmail.trim();
    const website=newWebsite.trim();

    if(!editingId || !name || !email|| !website)
    return;
  fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`,
   { 
    method:"PUT",
    headers:{"Content-Type":"application/json ; charset=utf-8"},
    body:JSON.stringify({name, email, website})
   })
   .then((response)=> response.json()) 
   .then((updated)=>{
    setUsers((prev)=>
    prev.map((u)=>
    u.id === editingId?
    {
      ...u,
      name,
      email,
      website
    }
    :u));
    alert("User updated Successfully!");
    cancelEdit();
   }
  )
  .catch(() => alert("updated failed!"));
  }
function cancelEdit(){
  setEditingId(null);
  setNewName("");
  setNewEmail("");
  setNewWebsite("");
}
function deleteUser(id){
  if(!window.confirm("Do you want to delete"))return;
  fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{method: "DELETE" })
     .then(()=>{
      setUsers((prev)=> prev.filter((u)=>u.id!==id));
      alert("user deleted successfully!")
    }).catch(()=> alert("user delete failed!"))
}
  return (
   <table className='table'>
    <thead>
      <tr>
      <th>ID</th>
      <th>name</th>
      <th>email</th>
      <th>website</th>
     
      <th>Action</th>
    </tr>
    </thead>
    <tbody>
      {users.map((user) =>
       <tr key={user.id}>
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.website}</td>
        {/*<td>{user.address.city},{user.address.street}</td>*/}
        <td>
          <Button varient="info" onClick={()=> startEdit(user)}>EDIT</Button>
          <Button varient="danger" onClick={()=>deleteUser(user.id)}>Delete</Button>
        </td>
      </tr>
    )
      
 }
     
    </tbody>
    <tfoot>
      <tr>
        <td></td>
        <td><input type='text' placeholder='Enter Name'  value={newName}
        onChange={(e)=>
          setNewName(e.target.value)
        }
        /></td>
        <td><input type='email' placeholder='Enter Email' 
        value={newEmail}
        onChange={(e)=>
          setNewEmail(e.target.value)
        }
        /></td>
        <td><input type='text' placeholder='Enter Website' value={newWebsite} 
        onChange={(e)=>
          setNewWebsite(e.target.value)
        }
        /></td>
         {/*<td><input type='text' placeholder='Enter City' value={newCity} 
        onChange={(e)=>
          setNewCity(e.target.value)
        }
        /><input type='text' placeholder='Enter Street' value={newStreet} 
        onChange={(e)=>
          setNewStreet(e.target.value)
        }
        /></td>*/}
        <td>
          {editingId?(
          <>
           <Button onClick={UpdateUser}>UpdateUser</Button>
           <Button onClick={cancelEdit}> Cancel</Button>
          </>
        ):(
          <Button variant='success' onClick={addUser}>Add User</Button>
        )}

        </td>
      </tr>
    </tfoot>
   </table>
  );
}
export default App;