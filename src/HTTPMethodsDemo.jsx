import { useState, useEffect } from 'react';
import axios from 'axios';

const HTTPMethodsDemo = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '' });

  // GET - Fetch all users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    setLoading(true);
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  // DELETE - Remove user
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => {
          // Remove from local state
          setUsers(users.filter(user => user.id !== id));
          console.log('Delete successful:', res.status); // 200 OK
        })
        .catch((err) => {
          console.error('Delete failed:', err.message);
          alert('Failed to delete user: ' + err.message);
        });
    }
  };

  // Start editing
  const startEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({ name: user.name, email: user.email });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingUser(null);
    setEditForm({ name: '', email: '' });
  };

  // PUT - Update user
  const handleUpdate = (id) => {
    axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, {
      id: id,
      name: editForm.name,
      email: editForm.email,
    })
      .then((res) => {
        // Update local state
        setUsers(users.map(user => 
          user.id === id ? { ...user, name: editForm.name, email: editForm.email } : user
        ));
        setEditingUser(null);
        console.log('Update successful:', res.status); // 200 OK
      })
      .catch((err) => {
        console.error('Update failed:', err.message);
        alert('Failed to update user: ' + err.message);
      });
  };

  if (loading) return <div className="status-box">Loading...</div>;
  if (error) return <div className="status-box status-error">Error: {error}</div>;

  return (
    <div className="demo-shell">
      <div className="top-row">
        <div>
          <h2>User Management</h2>
          <p className="subtext">JSONPlaceholder demo with edit/delete and smooth interactions.</p>
        </div>
        <div className="pill">Total: {users.length}</div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>City</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className={editingUser === user.id ? 'active-row' : ''}>
                <td>{user.id}</td>
                {editingUser === user.id ? (
                  <>
                    <td><input value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} /></td>
                    <td><input value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} /></td>
                    <td>{user.address?.city || 'N/A'}</td>
                    <td>
                      <button className="btn btn-save" onClick={() => handleUpdate(user.id)}>Save</button>
                      <button className="btn btn-cancel" onClick={cancelEdit}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address?.city || 'N/A'}</td>
                    <td>
                      <button className="btn btn-edit" onClick={() => startEdit(user)}>Edit</button>
                      <button className="btn btn-delete" onClick={() => handleDelete(user.id)}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HTTPMethodsDemo;