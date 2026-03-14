// components/UserForm.js
import  { useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,            // immutable update
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Fake API example
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData);

      if (response.status === 201) {
        toast.success('Form submitted successfully!');   // success notification
        setFormData({ name: '', email: '', password: '' });  // reset form
      } else {
        toast.error('Something went wrong.');  // error notification
      }

    } catch (error) {
      toast.error('Network error. Please try again!');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>User Registration</h2>
      
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <br />
      
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <br />
      
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <br />
      
      <button type="submit">Submit</button>
    </form>
  );
};

export default UserForm;