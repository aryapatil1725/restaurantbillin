import React from 'react';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemText, 
  Divider,
  Typography,
  IconButton
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import {
  Restaurant,
  Dashboard,
  MenuBook,
  Receipt,
  TableRestaurant,
  Kitchen,
  People,
  Assessment,
  Settings,
  ChevronLeft,
  Assignment,
  Inventory2
} from '@mui/icons-material';

const drawerWidth = 280;

const Sidebar = ({ mobileOpen, handleDrawerToggle, isMobile }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: <Dashboard /> },
    { path: '/menu', label: 'Menu', icon: <MenuBook /> },
    { path: '/orders', label: 'Orders', icon: <Receipt /> },
    { path: '/billing', label: 'Billing', icon: <Receipt /> },
    { path: '/inventory', label: 'Inventory', icon: <Inventory2 /> },
    { path: '/settings', label: 'Settings', icon: <Settings /> },
  ];

  const drawer = (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2, justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Restaurant sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6" color="primary">
            RBS
          </Typography>
        </Box>
        {isMobile && (
          <IconButton onClick={handleDrawerToggle}>
            <ChevronLeft />
          </IconButton>
        )}
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem 
            key={item.path} 
            component={Link} 
            to={item.path}
            sx={{
              bgcolor: isActive(item.path) ? 'primary.main' : 'transparent',
              color: isActive(item.path) ? 'white' : 'inherit',
              '&:hover': {
                bgcolor: isActive(item.path) ? 'primary.dark' : 'rgba(0, 0, 0, 0.04)',
              },
              borderRadius: 1,
              mx: 1,
              my: 0.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {item.icon}
              <ListItemText primary={item.label} />
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: { xs: '85%', sm: drawerWidth } },
        }}
      >
        {drawer}
      </Drawer>
      
      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Sidebar;