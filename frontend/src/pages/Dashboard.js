import React, { useEffect, useState } from 'react';
import API from '../api';
import { Container, Box, Typography, TextField, Button, List, ListItem, Checkbox, IconButton } from '@mui/material';
import TaskForm from '../components/TaskForm';

export default function Dashboard(){
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState('');

  const fetchProfile = async () => {
    const res = await API.get('/api/profile');
    setProfile(res.data);
  };

  const fetchTasks = async () => {
    const res = await API.get('/api/tasks', { params: { q } });
    setTasks(res.data);
  };

  useEffect(()=>{ fetchProfile(); fetchTasks(); }, []);

  const onCreate = async (payload) => { await API.post('/api/tasks', payload); fetchTasks(); };
  const onToggle = async (task) => { await API.put(`/api/tasks/${task._id}`, { ...task, completed: !task.completed }); fetchTasks(); };
  const onDelete = async (id) => { await API.delete(`/api/tasks/${id}`); fetchTasks(); };

  return (
    <Container>
      <Box sx={{ mt:3 }}>
        <Typography variant="h5">Dashboard</Typography>
        {profile && <Typography>Welcome, {profile.name} ({profile.email})</Typography>}

        <Box sx={{ mt:2 }}>
          <TaskForm onCreate={onCreate} />
        </Box>

        <Box sx={{ mt:2 }}>
          <TextField value={q} onChange={e=>setQ(e.target.value)} label="Search tasks" onKeyDown={e=>{ if(e.key==='Enter') fetchTasks(); }} />
          <Button onClick={fetchTasks} sx={{ ml:1 }}>Search</Button>
        </Box>

        <List>
          {tasks.map(t=> (
            <ListItem key={t._id} secondaryAction={
              <div>
                <Button onClick={()=>onDelete(t._id)}>Delete</Button>
              </div>
            }>
              <Checkbox checked={t.completed} onChange={()=>onToggle(t)} />
              <div>
                <Typography>{t.title}</Typography>
                <Typography variant="caption">{t.description}</Typography>
              </div>
            </ListItem>
          ))}
        </List>
      </Box>
    </Container>
  );
}
