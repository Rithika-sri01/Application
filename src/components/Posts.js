import { Button, Alert } from 'react-bootstrap';
import { useEffect, useState } from 'react';

function Posts() {
  const [users, setUsers] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);
  function addUser() {
    const title = newTitle.trim();
    const body = newBody.trim();

    if (title && body) {
      fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify({ title, body }),
        headers: { "Content-Type": "application/json; charset=utf-8" }
      })
        .then((response) => response.json())
        .then((data) => {
          setUsers([...users, data]);
          setSuccessMessage("✅ Post Added Successfully!");
          setNewTitle("");
          setNewBody("");
          setTimeout(() => setSuccessMessage(""), 3000);
        });
    }
  }

  return (
    <div>
      {successMessage && (
        <Alert variant="success">{successMessage}</Alert>
      )}

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) =>
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.title}</td>
              <td>{user.body}</td>
              <td>
                <Button variant="info" size="sm">Edit</Button>{' '}
                <Button variant="danger" size="sm">Delete</Button>
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td>
              <input
                type="text"
                className="form-control"
                placeholder="Enter title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                className="form-control"
                placeholder="Enter body"
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
              />
            </td>
            <td>
              <Button variant="success" onClick={addUser}>Add Post</Button>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Posts;



