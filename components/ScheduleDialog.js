'use client';

import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
  Paper,
  Divider,
  useMediaQuery,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useTheme } from '@mui/material/styles';
import { formatCLP, formatMonthYear } from '@/lib/loan';

export default function ScheduleDialog({ open, onClose, schedule, payment, totalPaid, totalInterest }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={fullScreen}
      PaperProps={{ sx: { borderRadius: { xs: 0, sm: 3 } } }}
    >
      <DialogTitle sx={{ pr: 6 }}>
        <Typography variant="h6">Calendario de pagos</Typography>
        <Typography variant="body2" color="text.secondary">
          Detalle mes a mes de tu crédito simulado
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 12, top: 12 }}
        >
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 0 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          divider={<Divider orientation="vertical" flexItem />}
          sx={{ p: 2.5, bgcolor: 'background.default' }}
          spacing={2}
        >
          <Box flex={1}>
            <Typography variant="caption" color="text.secondary">
              Cuota fija
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {formatCLP(payment)}
            </Typography>
          </Box>
          <Box flex={1}>
            <Typography variant="caption" color="text.secondary">
              Total intereses
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {formatCLP(totalInterest)}
            </Typography>
          </Box>
          <Box flex={1}>
            <Typography variant="caption" color="text.secondary">
              Total a pagar
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {formatCLP(totalPaid)}
            </Typography>
          </Box>
        </Stack>

        <TableContainer component={Paper} elevation={0} sx={{ maxHeight: 480 }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Mes</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell align="right">Cuota</TableCell>
                <TableCell align="right">Capital</TableCell>
                <TableCell align="right">Interés</TableCell>
                <TableCell align="right">Saldo</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {schedule.map((row) => (
                <TableRow
                  key={row.n}
                  hover
                  sx={{
                    bgcolor:
                      row.type === 'gracia'
                        ? 'rgba(236,17,26,0.06)'
                        : 'inherit',
                  }}
                >
                  <TableCell>{row.n}</TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>
                    {formatMonthYear(row.date)}
                  </TableCell>
                  <TableCell>
                    {row.type === 'gracia' ? (
                      <Chip
                        size="small"
                        label="Gracia"
                        color="secondary"
                        variant="outlined"
                      />
                    ) : (
                      <Chip
                        size="small"
                        label="Pago"
                        color="primary"
                        variant="outlined"
                      />
                    )}
                  </TableCell>
                  <TableCell align="right">
                    {row.payment > 0 ? formatCLP(row.payment) : '—'}
                  </TableCell>
                  <TableCell align="right">
                    {row.principal > 0 ? formatCLP(row.principal) : '—'}
                  </TableCell>
                  <TableCell align="right">{formatCLP(row.interest)}</TableCell>
                  <TableCell align="right">{formatCLP(row.balance)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
    </Dialog>
  );
}
