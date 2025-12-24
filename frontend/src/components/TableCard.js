import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Button,
  IconButton,
  Divider,
  Avatar
} from '@mui/material';
import {
  Restaurant,
  Group,
  EventAvailable,
  CleaningServices,
  Edit,
  Visibility
} from '@mui/icons-material';
import { getStatusColor, getStatusText } from '../utils/helpers';
import { TABLE_STATUS } from '../utils/constants';

const TableCard = ({ 
  table, 
  onEdit, 
  onView, 
  onReserve,
  onOccupy,
  onRelease,
  showActions = true 
}) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case TABLE_STATUS.AVAILABLE:
        return <Restaurant />;
      case TABLE_STATUS.OCCUPIED:
        return <Group />;
      case TABLE_STATUS.RESERVED:
        return <EventAvailable />;
      case TABLE_STATUS.CLEANING:
        return <CleaningServices />;
      default:
        return <Restaurant />;
    }
  };

  const getActionButtons = () => {
    if (!showActions) return null;

    switch (table.status) {
      case TABLE_STATUS.AVAILABLE:
        return (
          <Box display="flex" gap={1}>
            <Button 
              size="small" 
              variant="contained"
              onClick={() => onReserve(table)}
            >
              Reserve
            </Button>
            <Button 
              size="small" 
              variant="outlined"
              onClick={() => onOccupy(table)}
            >
              Occupy
            </Button>
          </Box>
        );
      case TABLE_STATUS.OCCUPIED:
        return (
          <Box display="flex" gap={1}>
            <IconButton 
              size="small" 
              onClick={() => onView(table)}
              color="primary"
            >
              <Visibility />
            </IconButton>
            <Button 
              size="small" 
              variant="outlined"
              color="error"
              onClick={() => onRelease(table)}
            >
              Release
            </Button>
          </Box>
        );
      case TABLE_STATUS.RESERVED:
        return (
          <Box display="flex" gap={1}>
            <IconButton 
              size="small" 
              onClick={() => onView(table)}
              color="primary"
            >
              <Visibility />
            </IconButton>
            <Button 
              size="small" 
              variant="contained"
              onClick={() => onOccupy(table)}
            >
              Occupy
            </Button>
          </Box>
        );
      case TABLE_STATUS.CLEANING:
        return (
          <Box display="flex" gap={1}>
            <IconButton 
              size="small" 
              onClick={() => onEdit(table)}
              color="info"
            >
              <Edit />
            </IconButton>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Card sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.1)',
      }
    }}>
      <CardContent sx={{
        flexGrow: 1,
        p: { xs: 2, sm: 3 },
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar
              sx={{
                bgcolor: getStatusColor(table.status, 'table') + '.main',
                width: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 }
              }}
            >
              {getStatusIcon(table.status)}
            </Avatar>
            <Box>
              <Typography variant="h6" component="div" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                Table {table.number}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Capacity: {table.capacity} seats
              </Typography>
            </Box>
          </Box>
          <Chip
            label={getStatusText(table.status, 'table')}
            color={getStatusColor(table.status, 'table')}
            size="small"
            sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' } }}
          />
        </Box>

        {table.current_order && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box mb={2}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Current Order:
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                Order #{table.current_order.id}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {table.current_order.customer_count} customers
              </Typography>
            </Box>
          </>
        )}

        {table.reservation && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box mb={2}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Reservation:
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                {table.reservation.customer_name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {table.reservation.time} • {table.reservation.party_size} guests
              </Typography>
            </Box>
          </>
        )}

        <Box mt="auto" pt={2}>
          {getActionButtons()}
        </Box>
      </CardContent>
    </Card>
  );
};

export default TableCard;
