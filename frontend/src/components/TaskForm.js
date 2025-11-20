import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

export default function TaskForm({ onCreate }){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!title) return;
    await onCreate({ title, description });
    setTitle(''); setDescription('');
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ display:'flex', gap:1 }}>
      <TextField label="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <TextField label="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <Button type="submit" variant="contained">Add</Button>
    </Box>
  );
}
