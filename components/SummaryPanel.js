'use client';

import * as React from 'react';
import {
  Card,
  Stack,
  Typography,
  Box,
  Button,
  Divider,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import PaidRoundedIcon from '@mui/icons-material/PaidRounded';
import PercentRoundedIcon from '@mui/icons-material/PercentRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import { formatCLP, formatPercent, formatMonthYear } from '@/lib/loan';

function StatRow({ icon, label, value, sub }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
      <Stack direction="row" spacing={1.25} alignItems="center">
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 2,
            bgcolor: 'rgba(236,17,26,0.08)',
            color: 'primary.main',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary">
            {label}
          </Typography>
          {sub && (
            <Typography variant="caption" color="text.secondary">
              {sub}
            </Typography>
          )}
        </Box>
      </Stack>
      <Typography variant="subtitle1" fontWeight={700} color="text.primary">
        {value}
      </Typography>
    </Stack>
  );
}

export default function SummaryPanel({
  amount,
  months,
  graceMonths,
  annualRate,
  payment,
  totalPaid,
  totalInterest,
  schedule,
  onContinue,
  onViewSchedule,
}) {
  const cae = annualRate + 0.018;
  const firstPaymentDate = schedule.find((r) => r.type === 'cuota')?.date;
  const lastPaymentDate = schedule[schedule.length - 1]?.date;

  return (
    <Card sx={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

      {/* ── CABECERA ROJA ── */}
      <Box
        sx={{
          bgcolor: '#EC111A',
          px: { xs: 2.5, md: 3.5 },
          pt: { xs: 2.5, md: 3 },
          pb: { xs: 2.5, md: 3 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Círculo decorativo sutil */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            width: 200,
            height: 200,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.07)',
            top: -80,
            right: -60,
            pointerEvents: 'none',
          }}
        />

        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box>
            <Typography
              variant="overline"
              sx={{ color: 'rgba(255,255,255,0.75)', letterSpacing: 1.5, lineHeight: 1 }}
            >
              Resumen de tu simulación
            </Typography>
            <Typography variant="h6" fontWeight={700} color="#fff" mt={0.25}>
              Cuota mensual estimada
            </Typography>
          </Box>
          <Chip
            size="small"
            label="Sujeto a evaluación"
            sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600, mt: 0.25 }}
          />
        </Stack>

        <Typography
          variant="h3"
          sx={{ fontWeight: 800, letterSpacing: '-1px', color: '#fff', lineHeight: 1.1 }}
        >
          {formatCLP(payment)}
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)', mt: 0.75 }}>
          {months} cuotas fijas
          {graceMonths > 0
            ? ` · ${graceMonths} ${graceMonths === 1 ? 'mes' : 'meses'} de gracia`
            : ''}
        </Typography>
      </Box>

      {/* ── CUERPO BLANCO ── */}
      <Box
        sx={{
          px: { xs: 2.5, md: 3.5 },
          pt: 3,
          pb: 2.5,
          bgcolor: 'background.paper',
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Stack spacing={2} mb={3}>
          <StatRow
            icon={<PaidRoundedIcon fontSize="small" />}
            label="Monto solicitado"
            value={formatCLP(amount)}
          />
          <Divider />
          <StatRow
            icon={<PercentRoundedIcon fontSize="small" />}
            label="Tasa de interés anual"
            sub={`CAE referencial ${formatPercent(cae)}`}
            value={formatPercent(annualRate)}
          />
          <Divider />
          <StatRow
            icon={<ReceiptLongRoundedIcon fontSize="small" />}
            label="Total intereses"
            value={formatCLP(totalInterest)}
          />
          <Divider />
          <StatRow
            icon={<ReceiptLongRoundedIcon fontSize="small" />}
            label="Total a pagar"
            value={formatCLP(totalPaid)}
          />
        </Stack>

        {/* Calendario */}
        <Box
          sx={{
            bgcolor: 'background.default',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            px: 2,
            py: 1.5,
            mb: 'auto',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1.5}>
            <Stack direction="row" spacing={1.25} alignItems="center">
              <CalendarMonthRoundedIcon fontSize="small" color="primary" />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Calendario de pagos
                </Typography>
                <Typography variant="body2" fontWeight={600} color="text.primary">
                  {firstPaymentDate
                    ? `${formatMonthYear(firstPaymentDate)} → ${formatMonthYear(lastPaymentDate)}`
                    : '—'}
                </Typography>
              </Box>
            </Stack>
            <Tooltip arrow title="Ver detalle de cuotas">
              <IconButton
                onClick={onViewSchedule}
                color="primary"
                sx={{
                  bgcolor: 'rgba(236,17,26,0.07)',
                  '&:hover': { bgcolor: 'rgba(236,17,26,0.14)' },
                }}
              >
                <VisibilityRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          endIcon={<ArrowForwardRoundedIcon />}
          onClick={onContinue}
          sx={{ mt: 3, py: 1.5, fontSize: 16 }}
        >
          Continuar con la solicitud
        </Button>
        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', mt: 1.25 }}>
          Recibirás el contacto de un ejecutivo en menos de 24 hrs hábiles.
        </Typography>
      </Box>
    </Card>
  );
}
