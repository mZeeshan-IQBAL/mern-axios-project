import React, { useState, useEffect } from 'react';
import UserForm from '../components/UserForm';
import UserList from '../components/UserList';
import api from '../services/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users');
      setUsers(res.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch users.');
      console.error(err);
    } finally { setLoading(false); }
  };

  const handleAddUser = async (userData) => {
    try { await api.post('/users', userData); fetchUsers(); return { success: true }; }
    catch (err) { return { success: false, error: err.response?.data?.message || 'Failed to add user' }; }
  };

  const handleUpdateUser = async (id, userData) => {
    try { await api.put(`/users/${id}`, userData); fetchUsers(); setEditingUser(null); return { success: true }; }
    catch (err) { return { success: false, error: err.response?.data?.message || 'Failed to update user' }; }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure?')) {
      try { await api.delete(`/users/${id}`); fetchUsers(); }
      catch (err) { setError('Failed to delete user.'); console.error(err); }
    }
  };

  return (
    <div className="fade-in p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold text-dark mb-4 md:mb-0">Users Management</h1>
        {editingUser && <button onClick={() => setEditingUser(null)} className="bg-red-500 text-white px-4 py-2 rounded">Cancel Edit</button>}
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-4 border rounded shadow">
          <h2 className="text-xl font-semibold mb-4 text-dark">{editingUser ? 'Edit User' : 'Add New User'}</h2>
          <UserForm onSubmit={editingUser ? handleUpdateUser : handleAddUser} initialData={editingUser} isEditing={!!editingUser} />
        </div>

        <div className="card p-4 border rounded shadow">
          <h2 className="text-xl font-semibold mb-4 text-dark">User List</h2>
          {loading ? <div className="flex justify-center items-center h-32"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div></div> :
            <UserList users={users} onEdit={setEditingUser} onDelete={handleDeleteUser} />}
        </div>
      </div>
    </div>
  );
};

export default Users;
