'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Grid,
  Box,
  Typography,
  Stack,
  Chip,
} from '@mui/material';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';

import AppBarTop from '@/components/AppBarTop';
import SimulatorPanel from '@/components/SimulatorPanel';
import SummaryPanel from '@/components/SummaryPanel';
import ScheduleDialog from '@/components/ScheduleDialog';

import {
  buildSchedule,
  getAnnualRate,
  LOAN_CONFIG,
} from '@/lib/loan';
import { saveSimulation } from '@/lib/storage';

export default function HomePage() {
  const router = useRouter();
  const [amount, setAmount] = React.useState(3_000_000);
  const [months, setMonths] = React.useState(24);
  const [graceMonths, setGraceMonths] = React.useState(0);
  const [inputMode, setInputMode] = React.useState('slider');
  const [scheduleOpen, setScheduleOpen] = React.useState(false);

  const annualRate = React.useMemo(
    () => getAnnualRate(amount, months),
    [amount, months],
  );

  const result = React.useMemo(
    () =>
      buildSchedule({
        amount,
        months,
        graceMonths,
        annualRate,
      }),
    [amount, months, graceMonths, annualRate],
  );

  const handleContinue = () => {
    saveSimulation({
      amount,
      months,
      graceMonths,
      annualRate,
      payment: result.payment,
      totalPaid: result.totalPaid,
      totalInterest: result.totalInterest,
    });
    router.push('/solicitud');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBarTop />

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack spacing={1.5} mb={{ xs: 3, md: 4 }} alignItems="flex-start">
          <Chip
            size="small"
            color="primary"
            variant="outlined"
            label="Simulador en línea"
            sx={{ fontWeight: 600 }}
          />
          <Typography variant="h4">Simula tu crédito de consumo</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720 }}>
            Elige el monto y el plazo que mejor se ajuste a ti. Configura hasta
            2 meses de gracia y revisa tu calendario antes de enviar la
            solicitud a un ejecutivo.
          </Typography>
        </Stack>

        <Grid container spacing={{ xs: 2.5, md: 3 }} alignItems="stretch">
          <Grid item xs={12} md={7}>
            <SimulatorPanel
              amount={amount}
              months={months}
              graceMonths={graceMonths}
              inputMode={inputMode}
              onAmountChange={setAmount}
              onMonthsChange={setMonths}
              onGraceMonthsChange={setGraceMonths}
              onInputModeChange={setInputMode}
            />
          </Grid>
          <Grid item xs={12} md={5}>
            <SummaryPanel
              amount={amount}
              months={months}
              graceMonths={graceMonths}
              annualRate={annualRate}
              payment={result.payment}
              totalPaid={result.totalPaid}
              totalInterest={result.totalInterest}
              schedule={result.schedule}
              onContinue={handleContinue}
              onViewSchedule={() => setScheduleOpen(true)}
            />
          </Grid>
        </Grid>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          mt={{ xs: 3, md: 4 }}
          justifyContent="center"
          alignItems="center"
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <VerifiedRoundedIcon color="primary" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Simulación referencial sin compromiso
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <LockRoundedIcon color="primary" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Tus datos están protegidos
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <BoltRoundedIcon color="primary" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Respuesta en 24 hrs hábiles
            </Typography>
          </Stack>
        </Stack>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', mt: 4, textAlign: 'center' }}
        >
          * Producto demostrativo. Las tasas mostradas son referenciales y se
          calculan localmente con fines de demostración. Montos entre $
          {LOAN_CONFIG.amount.min.toLocaleString('es-CL')} y $
          {LOAN_CONFIG.amount.max.toLocaleString('es-CL')}.
        </Typography>
      </Container>

      <ScheduleDialog
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        schedule={result.schedule}
        payment={result.payment}
        totalPaid={result.totalPaid}
        totalInterest={result.totalInterest}
      />
    </Box>
  );
}
