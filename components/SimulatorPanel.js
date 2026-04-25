'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  Stack,
  Typography,
  Slider,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  InputAdornment,
  Box,
  Chip,
  Tooltip,
  IconButton,
  Divider,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import { LOAN_CONFIG, formatNumber } from '@/lib/loan';

function clamp(value, min, max) {
  if (isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export default function SimulatorPanel({
  amount,
  months,
  graceMonths,
  inputMode,
  onAmountChange,
  onMonthsChange,
  onGraceMonthsChange,
  onInputModeChange,
}) {
  const [amountText, setAmountText] = React.useState(String(amount));
  const [monthsText, setMonthsText] = React.useState(String(months));

  React.useEffect(() => setAmountText(String(amount)), [amount]);
  React.useEffect(() => setMonthsText(String(months)), [months]);

  const amountMarks = [
    { value: LOAN_CONFIG.amount.min, label: '$200K' },
    { value: 5_000_000, label: '$5M' },
    { value: 15_000_000, label: '$15M' },
    { value: LOAN_CONFIG.amount.max, label: '$30M' },
  ];

  const monthMarks = [
    { value: 6, label: '6' },
    { value: 12, label: '12' },
    { value: 24, label: '24' },
    { value: 36, label: '36' },
    { value: 48, label: '48' },
    { value: 72, label: '72' },
  ];

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          mb={2}
        >
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <TuneRoundedIcon fontSize="small" />
            </Box>
            <Box>
              <Typography variant="h6" lineHeight={1.1}>
                Personaliza tu crédito
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Ajusta monto, plazo y meses de gracia
              </Typography>
            </Box>
          </Stack>

          <ToggleButtonGroup
            size="small"
            exclusive
            value={inputMode}
            onChange={(_, v) => v && onInputModeChange(v)}
            sx={{ bgcolor: 'background.default', borderRadius: 2, p: 0.25 }}
          >
            <ToggleButton value="slider" sx={{ border: 0, borderRadius: 1.5, px: 1.5 }}>
              <TuneRoundedIcon fontSize="small" sx={{ mr: 0.5 }} />
              Sliders
            </ToggleButton>
            <ToggleButton value="manual" sx={{ border: 0, borderRadius: 1.5, px: 1.5 }}>
              <EditRoundedIcon fontSize="small" sx={{ mr: 0.5 }} />
              Manual
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* MONTO */}
        <Stack spacing={1.5} mb={3.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline">
            <Typography variant="subtitle2" color="text.secondary">
              Monto a solicitar
            </Typography>
            <Typography variant="h5" color="primary.main">
              ${formatNumber(amount)}
            </Typography>
          </Stack>

          {inputMode === 'slider' ? (
            <Box px={1}>
              <Slider
                value={amount}
                min={LOAN_CONFIG.amount.min}
                max={LOAN_CONFIG.amount.max}
                step={LOAN_CONFIG.amount.step}
                marks={amountMarks}
                valueLabelDisplay="auto"
                valueLabelFormat={(v) => `$${formatNumber(v)}`}
                onChange={(_, v) => onAmountChange(v)}
              />
            </Box>
          ) : (
            <TextField
              fullWidth
              size="medium"
              value={amountText}
              onChange={(e) => {
                const raw = e.target.value.replace(/[^0-9]/g, '');
                setAmountText(raw);
              }}
              onBlur={() => {
                const v = clamp(
                  Number(amountText),
                  LOAN_CONFIG.amount.min,
                  LOAN_CONFIG.amount.max,
                );
                onAmountChange(v);
                setAmountText(String(v));
              }}
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              helperText={`Entre $${formatNumber(LOAN_CONFIG.amount.min)} y $${formatNumber(LOAN_CONFIG.amount.max)}`}
            />
          )}
        </Stack>

        {/* CUOTAS */}
        <Stack spacing={1.5} mb={3.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline">
            <Typography variant="subtitle2" color="text.secondary">
              Cantidad de cuotas
            </Typography>
            <Typography variant="h5" color="primary.main">
              {months} <Typography component="span" variant="body2" color="text.secondary">meses</Typography>
            </Typography>
          </Stack>

          {inputMode === 'slider' ? (
            <Box px={1}>
              <Slider
                value={months}
                min={LOAN_CONFIG.months.min}
                max={LOAN_CONFIG.months.max}
                step={LOAN_CONFIG.months.step}
                marks={monthMarks}
                valueLabelDisplay="auto"
                valueLabelFormat={(v) => `${v} meses`}
                onChange={(_, v) => onMonthsChange(v)}
              />
            </Box>
          ) : (
            <TextField
              fullWidth
              type="number"
              value={monthsText}
              onChange={(e) => setMonthsText(e.target.value)}
              onBlur={() => {
                const v = clamp(
                  Number(monthsText),
                  LOAN_CONFIG.months.min,
                  LOAN_CONFIG.months.max,
                );
                onMonthsChange(v);
                setMonthsText(String(v));
              }}
              InputProps={{
                endAdornment: <InputAdornment position="end">meses</InputAdornment>,
              }}
              helperText={`Entre ${LOAN_CONFIG.months.min} y ${LOAN_CONFIG.months.max} meses`}
            />
          )}
        </Stack>

        {/* MESES DE GRACIA */}
        <Box
          sx={{
            p: 2.25,
            borderRadius: 3,
            bgcolor: 'background.default',
            border: '1px dashed',
            borderColor: 'divider',
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1.5}
          >
            <Stack direction="row" spacing={1.25} alignItems="center">
              <EventAvailableRoundedIcon color="secondary" />
              <Box>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Typography variant="subtitle2">Meses de gracia</Typography>
                  <Tooltip
                    arrow
                    title="Comienzas a pagar después de los meses seleccionados. Durante ese período el interés se capitaliza."
                  >
                    <IconButton size="small" sx={{ p: 0.25 }}>
                      <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Posterga el inicio de tus pagos hasta 2 meses
                </Typography>
              </Box>
            </Stack>

            <ToggleButtonGroup
              size="small"
              exclusive
              value={graceMonths}
              onChange={(_, v) => v != null && onGraceMonthsChange(v)}
              sx={{ bgcolor: 'background.paper' }}
            >
              {[0, 1, 2].map((m) => (
                <ToggleButton key={m} value={m} sx={{ px: 2, borderRadius: 2 }}>
                  {m === 0 ? 'Sin gracia' : `${m} ${m === 1 ? 'mes' : 'meses'}`}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Stack>

          {graceMonths > 0 && (
            <Stack direction="row" spacing={1} mt={1.5} flexWrap="wrap">
              <Chip
                size="small"
                color="secondary"
                variant="outlined"
                label={`Primer pago en mes ${graceMonths + 1}`}
              />
              <Chip
                size="small"
                variant="outlined"
                label="El interés capitaliza durante la gracia"
              />
            </Stack>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
