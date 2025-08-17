import React, { useEffect, useState } from 'react';
import '../../styles/components/users/Sidebar.css';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

function Sidebar() {
  const [users, setUsers] = useState([]);
  const { contactId } = useParams();
  const [friendEmail, setFriendEmail] = useState('');
  const [friend, setFriend] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('http://localhost:5000/users');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();

        // Parse logged in user from localStorage and filter self out
        const userStr = localStorage.getItem('user');
        const loggedInUser = userStr ? JSON.parse(userStr) : null;
        const filteredUsers = loggedInUser ? data.filter(x => x.id !== loggedInUser.id) : data;

        setUsers(filteredUsers);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };

    fetchUsers();
  }, []);

  const findFriend = async (e) => {
    e.preventDefault();
    setError('');
    setFriend(null);

    if (!friendEmail.trim()) {
      setError('Please enter a valid email');
      return;
    }

    setLoading(true);
    try {
      // Backend expects email as query param
      const response = await axios.get(`http://localhost:5000/users/find-friend`, {
        params: { email: friendEmail.trim() }
      });

      if (response.data) {
        setFriend(response.data);
      } else {
        setError('Friend not found on ChatUs');
      }
    } catch (err) {
      console.error('Friend search failed:', err);
      setError('Friend not found on ChatUs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Contacts</h2>
      </div>
      <ul className="sidebar-menu">
        {users.length === 0 ? (
          <li className="sidebar-item">No contacts found</li>
        ) : (
          users.map((user) => (
            <li
              key={user.id}
              className={`sidebar-item ${String(contactId) === String(user.id) ? 'active' : ''}`}
            >
              <Link to={`/user/${user.id}`} className="sidebar-link">
                {user.name}
              </Link>
            </li>
          ))
        )}
      </ul>
    </aside>
  );
}

export default Sidebar;
