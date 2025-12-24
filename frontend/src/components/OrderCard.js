import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Button,
  IconButton,
  Divider
} from '@mui/material';
import {
  Visibility,
  Edit,
  Delete,
  Receipt,
  LocalFireDepartment,
  AccessTime
} from '@mui/icons-material';
import { formatCurrency, formatDate, getStatusColor, getStatusText, getEstimatedTime } from '../utils/helpers';
import { ORDER_STATUSES } from '../utils/constants';

const OrderCard = ({ 
  order, 
  onView, 
  onEdit, 
  onDelete, 
  onBill,
  showActions = true,
  compact = false 
}) => {

  const estimatedTime = getEstimatedTime(order.items || []);

  if (compact) {
    return (
      <Card sx={{
        mb: 2,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
        }
      }}>
        <CardContent sx={{ py: 2, px: { xs: 2, sm: 3 } }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                Order #{order.id}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Table {order.table_number} • {formatDate(order.created_at)}
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Chip
                label={getStatusText(order.status, 'order')}
                color={getStatusColor(order.status, 'order')}
                size="small"
                sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' } }}
              />
              <Typography variant="h6" color="primary" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                {formatCurrency(order.total_amount)}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  }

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
          <Box>
            <Typography variant="h6" component="div" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
              Order #{order.id}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Table {order.table_number}
            </Typography>
          </Box>
          <Chip
            label={getStatusText(order.status, 'order')}
            color={getStatusColor(order.status, 'order')}
            size="small"
            sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' } }}
          />
        </Box>

        <Box display="flex" alignItems="center" gap={1} mb={2}>
          <AccessTime fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {formatDate(order.created_at)}
          </Typography>
          {order.status === ORDER_STATUSES.PREPARING && (
            <>
              <LocalFireDepartment fontSize="small" color="warning" />
              <Typography variant="body2" color="warning.main">
                ~{estimatedTime} min
              </Typography>
            </>
          )}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box mb={2}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Items ({order.items?.length || 0}):
          </Typography>
          {order.items?.slice(0, 3).map((item, index) => (
            <Box key={index} display="flex" justifyContent="space-between" mb={0.5}>
              <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                {item.name} x{item.quantity}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                {formatCurrency(item.price * item.quantity)}
              </Typography>
            </Box>
          ))}
          {order.items?.length > 3 && (
            <Typography variant="body2" color="text.secondary">
              +{order.items.length - 3} more items
            </Typography>
          )}
        </Box>

        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" color="primary" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
            {formatCurrency(order.total_amount)}
          </Typography>
          
          {showActions && (
            <Box display="flex" gap={1}>
              <IconButton
                size="small"
                onClick={() => onView(order)}
                color="primary"
              >
                <Visibility />
              </IconButton>
              {order.status === ORDER_STATUSES.PENDING && (
                <IconButton
                  size="small"
                  onClick={() => onEdit(order)}
                  color="info"
                >
                  <Edit />
                </IconButton>
              )}
              {order.status === ORDER_STATUSES.PENDING && (
                <IconButton
                  size="small"
                  onClick={() => onDelete(order.id)}
                  color="error"
                >
                  <Delete />
                </IconButton>
              )}
              {order.status === ORDER_STATUSES.COMPLETED && (
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => onBill(order)}
                  startIcon={<Receipt />}
                  sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' } }}
                >
                  Bill
                </Button>
              )}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default OrderCard;
