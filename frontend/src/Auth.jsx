import { useState } from 'react';
import API from './api';

export default function Auth({ setToken }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        const res = await API.post('/auth/register', formData);
        alert(res.data.message + " Ippo login pannunga!");
        setIsRegister(false);
      } else {
        const res = await API.post('/auth/login', { email: formData.email, password: formData.password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('username', res.data.user.username);
        setToken(res.data.token);
        alert("Login Successfully!");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Etho thappu nadanthuruku!");
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f4f6f9',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div style={{
        background: '#ffffff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        {/* Project Branding Header */}
        <h2 style={{ color: '#0056b3', marginBottom: '8px', fontSize: '28px', fontWeight: 'bold' }}>Thiranex Blog</h2>
        <p style={{ color: '#666', marginBottom: '24px', fontSize: '14px' }}>
          {isRegister ? "Join us today! Create an account." : "Welcome back! Please login to your account."}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {isRegister && (
            <input 
              type="text" 
              placeholder="Full Name / Username" 
              required 
              style={{ padding: '12px 16px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none' }}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })} 
            />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            required 
            style={{ padding: '12px 16px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none' }}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            required 
            style={{ padding: '12px 16px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none' }}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
          />
          
          <button 
            type="submit" 
            style={{ 
              padding: '12px', 
              background: '#0056b3', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '6px', 
              fontSize: '16px', 
              fontWeight: '6px', 
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#004085'}
            onMouseOut={(e) => e.target.style.background = '#0056b3'}
          >
            {isRegister ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <p 
          onClick={() => setIsRegister(!isRegister)} 
          style={{ cursor: 'pointer', color: '#007bff', marginTop: '20px', fontSize: '14px', fontWeight: '500' }}
        >
          {isRegister ? "Already have an account? Login here" : "Don't have an account? Register here"}
        </p>
      </div>
    </div>
  );
}