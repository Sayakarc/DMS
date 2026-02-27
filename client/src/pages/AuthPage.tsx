import { Box, Button, Container, Paper, TextField, Typography, Link } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authRequest } from '../features/auth/authSlice';
import type { RootState } from '../app/store';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({email:'', password: '', name:''});
  const dispatch = useDispatch();
  const {loading, error} = useSelector((state: RootState)=>state.auth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(authRequest(formData));
  }

  return (<Container maxWidth="xs">
      <Paper elevation={6} sx={{ p: 4, mt: 10, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom fontWeight="bold">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </Typography>
        
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          {!isLogin && (
            <TextField
              fullWidth label="Full Name" margin="normal" required
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          )}
          <TextField
            fullWidth label="Email Address" margin="normal" required
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <TextField
            fullWidth label="Password" type="password" margin="normal" required
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          {error && <Typography color="error" variant="caption">{error}</Typography>}

          <Button
            fullWidth variant="contained" size="large" type="submit"
            disabled={loading} sx={{ mt: 3, mb: 2 }}
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </Button>

          <Box textAlign="center">
            <Link component="button" variant="body2" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};