import React, { useState } from 'react';
import API from '../api';
import { TextField, Button, Container, Box, Typography } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await API.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    }catch(err){
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt:4 }}>
        <Typography variant="h5">Login</Typography>
        <form onSubmit={submit}>
          <TextField fullWidth label="Email" margin="normal" value={email} onChange={e=>setEmail(e.target.value)} />
          <TextField fullWidth type="password" label="Password" margin="normal" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <Typography color="error">{error}</Typography>}
          <Button variant="contained" color="primary" type="submit" sx={{ mt:2 }}>Login</Button>
        </form>
        <Box sx={{ mt:2 }}>
          <Link to="/register">Create an account</Link>
        </Box>
      </Box>
    </Container>
  );
}
