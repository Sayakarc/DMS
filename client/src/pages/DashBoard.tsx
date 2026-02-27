import { Box, Grid, Paper, Typography, Breadcrumbs, Link, Button } from '@mui/material';
import { Folder, InsertDriveFile, CloudUpload } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { createFolderRequest, setCurrentFolder, uploadStart } from '../features/drive/driveSlice';
import type React from 'react';
import { logout } from '../features/auth/authSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items, path, currentFolderId } = useSelector((state: RootState) => state.drive);
  console.log(items);
  

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      dispatch(uploadStart({ 
        file, 
        parentId: currentFolderId 
      }));
      console.log(file, currentFolderId);
      
    }
  };
  const handleFolderCreate = () => {
    const name = "Folder1";
    const parentId = currentFolderId;
    dispatch(createFolderRequest({name, parentId}));
  };
  const handleLogOut=(e: React.FormEvent)=>{
    e.preventDefault();
    dispatch(logout());
  }
  
  return (
    <Box sx={{ p: 4 }}>
      <Box  marginBottom={10} width={'full'} gap={2}   justifyItems={'flex-end'}>
        <Box alignItems={'flex-end'} display={'flex'}  >
          <Button onClick={(e)=>{handleLogOut(e)}} variant='contained' color='error'>Log Out</Button>
        </Box>
      </Box>
      <Box sx={{  justifyContent: 'space-between', gap: 5, mb: 5 }}>
        <Typography variant="h4" mb={3}>My Documents</Typography>
        <Button variant="contained" sx={{mr: 5}} startIcon={<CloudUpload />} component="label">
          Upload
          <input type="file" hidden onChange={handleFileUpload} />
        </Button>
        <Button variant="outlined" startIcon={<Folder />} component="label" onClick={()=>handleFolderCreate()}>
          Create Folder
        </Button>

      </Box>

      <Breadcrumbs sx={{ mb: 3 }}>
        <Link sx={{cursor: 'pointer'}} underline="hover" color="inherit" onClick={() => dispatch(setCurrentFolder({ id: null, name: 'Root' }))}>
          Root
        </Link>
        {path.map((p) => (
          <Typography key={p.id} sx={{cursor: 'pointer'}} color="text.primary">{p.name}</Typography>
        ))}
      </Breadcrumbs>

      <Grid container spacing={3} sx={{display: 'flex', flexDirection: 'row'}}>
        {items.map((item) => (
          <Grid size={{md: 12, sm: 6, xs: 3}}  key={item.id}>
            <Paper 
              sx={{ p: 2, display: 'flex', alignItems: 'center', cursor: 'pointer' }}
              onClick={() => item.type === 'folder' && dispatch(setCurrentFolder({ id: item.id, name: item.name }))}
            >
              {item.type === 'folder' ? <Folder sx={{ mr: 2, color: '#FFB020' }} /> : <InsertDriveFile sx={{ mr: 2, color: '#2196F3' }} />}
              <Typography noWrap>{item.name}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;