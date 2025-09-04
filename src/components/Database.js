import 'bootstrap/dist/css/bootstrap.min.css';
import { Button} from 'react-bootstrap';
import { useEffect, useState } from 'react';
function Database() {
 const[users,setUsers]=useState([]);
 
 const[newName,setNewName]= useState("");
 const[newAge,setNewAge]=useState("");
 const[newCity,setNewCity]=useState("");
// const[newCity,setNewCity]=useState("");
// const[newStreet,setNewStreet]=useState("");
const[editingId,setEditingId]=useState(null);
 useEffect( ()=>{
  fetch('http://localhost:3005/users')
  .then((response)=> response.json())
  .then((data)=> setUsers(data))
 } ,[] )
 function addUser(){
 const name = newName.trim();
 const age=newAge.trim();
 const city= newCity.trim();
 if(name && age && city){
  fetch('http://localhost:3005/users',
    {
      method :"POST",
      body:JSON.stringify(
        {
          name,
          age,
        city,
          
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
   setNewAge("");
   setNewCity("");   
 })
 }
 }
 function startEdit(user){
     setEditingId(user.id);
     setNewName(user.name||"");
     setNewAge(user.email||"");
    setNewCity(user.website||"")
   }

  //Update(PUT)
  function UpdateUser(){
    const name= newName.trim();
    const age=newAge.trim();
    const city=newCity.trim();

    if(!editingId || !name || !age|| !city)
    return;
  fetch(`http://localhost:3005/users/${editingId}`,
   { 
    method:"PUT",
    headers:{"Content-Type":"application/json ; charset=utf-8"},
    body:JSON.stringify({name, age, city})
   })
   .then((response)=> response.json()) 
   .then((updated)=>{
    setUsers((prev)=>
    prev.map((u)=>
    u.id === editingId?
    {
      ...u,
      name,
      age,
      city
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
  setNewAge("");
  setNewCity("");
}
function deleteUser(id){
  if(!window.confirm("Do you want to delete"))return;
  fetch(`http://localhost:3005/users/${id}`,{method: "DELETE" })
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
      <th>age</th>
      <th>city</th>
     
      <th>Action</th>
    </tr>
    </thead>
    <tbody>
      {users.map((user) =>
       <tr key={user.id}>
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.age}</td>
        <td>{user.city}</td>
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
        <td><input type='num' placeholder='Enter NUM' 
        value={newAge}
        onChange={(e)=>
          setNewAge(e.target.value)
        }
        /></td>
        <td><input type='text' placeholder='Enter Website' value={newCity} 
        onChange={(e)=>
          setNewCity(e.target.value)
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
export default Database;