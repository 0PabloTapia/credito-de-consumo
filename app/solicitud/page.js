'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Card,
  CardContent,
  Grid,
  TextField,
  Typography,
  Box,
  Button,
  Stack,
  MenuItem,
  Divider,
  Alert,
  Chip,
  IconButton,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

import AppBarTop from '@/components/AppBarTop';
import { loadSimulation } from '@/lib/storage';
import { formatCLP, formatPercent } from '@/lib/loan';

const CONTACT_TIMES = [
  { value: 'manana', label: 'Mañana (09:00 – 12:00)' },
  { value: 'tarde', label: 'Tarde (12:00 – 18:00)' },
  { value: 'noche', label: 'Noche (18:00 – 21:00)' },
];

const PURPOSES = [
  'Consolidación de deudas',
  'Reparaciones del hogar',
  'Educación',
  'Salud',
  'Viaje',
  'Compra de vehículo',
  'Otro',
];

export default function SolicitudPage() {
  const router = useRouter();
  const [simulacion, setSimulacion] = React.useState(null);
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    nombre: '',
    rut: '12.345.678-9',
    email: '',
    telefono: '',
    proposito: '',
    horario: 'manana',
    acepta: false,
  });
  const [errors, setErrors] = React.useState({});

  React.useEffect(() => {
    setSimulacion(loadSimulation());
  }, []);

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
  };

  const validate = () => {
    const e = {};
    if (!form.nombre.trim() || form.nombre.trim().length < 3)
      e.nombre = 'Ingresa tu nombre completo';
    if (!/^[\d.\-kK]{7,12}$/.test(form.rut.trim()))
      e.rut = 'Ingresa un RUT válido (ej. 12.345.678-9)';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Ingresa un correo válido';
    if (!/^\+?\d[\d\s]{7,14}$/.test(form.telefono))
      e.telefono = 'Ingresa un teléfono válido';
    if (!form.proposito) e.proposito = 'Selecciona el propósito';
    if (!form.acepta) e.acepta = 'Debes aceptar los términos';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBarTop />

      <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
          <IconButton onClick={() => router.push('/')} size="small">
            <ArrowBackRoundedIcon />
          </IconButton>
          <Typography variant="body2" color="text.secondary">
            Volver al simulador
          </Typography>
        </Stack>

        {submitted ? (
          <Card>
            <CardContent sx={{ p: { xs: 3, md: 5 }, textAlign: 'center' }}>
              <CheckCircleRoundedIcon
                color="secondary"
                sx={{ fontSize: 64, mb: 2 }}
              />
              <Typography variant="h5" fontWeight={700}>
                ¡Solicitud enviada!
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
                Hemos recibido tu solicitud. Un ejecutivo se pondrá en contacto
                contigo en el horario seleccionado dentro de las próximas 24
                hrs hábiles.
              </Typography>

              {simulacion && (
                <Stack
                  direction="row"
                  spacing={1}
                  justifyContent="center"
                  flexWrap="wrap"
                  useFlexGap
                  mb={3}
                >
                  <Chip label={`Monto: ${formatCLP(simulacion.amount)}`} />
                  <Chip label={`${simulacion.months} cuotas`} />
                  <Chip
                    label={`Cuota: ${formatCLP(simulacion.payment)}`}
                    color="primary"
                  />
                  {simulacion.graceMonths > 0 && (
                    <Chip
                      label={`${simulacion.graceMonths} ${
                        simulacion.graceMonths === 1 ? 'mes' : 'meses'
                      } de gracia`}
                      color="secondary"
                    />
                  )}
                </Stack>
              )}

              <Stack direction="row" justifyContent="center" spacing={1.5}>
                <Button variant="outlined" onClick={() => router.push('/')}>
                  Volver al inicio
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} md={7}>
              <Card>
                <CardContent
                  component="form"
                  onSubmit={handleSubmit}
                  sx={{ p: { xs: 2.5, md: 3.5 } }}
                  noValidate
                >
                  <Typography variant="h5" fontWeight={700}>
                    Datos de contacto
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mb={3}>
                    Completa el formulario y un ejecutivo se contactará contigo.
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Nombre completo"
                        value={form.nombre}
                        onChange={update('nombre')}
                        error={!!errors.nombre}
                        helperText={errors.nombre}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="RUT"
                        placeholder="12.345.678-9"
                        value={form.rut}
                        onChange={update('rut')}
                        error={!!errors.rut}
                        helperText={errors.rut}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Teléfono"
                        placeholder="+56 9 1234 5678"
                        value={form.telefono}
                        onChange={update('telefono')}
                        error={!!errors.telefono}
                        helperText={errors.telefono}
                        required
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Correo electrónico"
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        error={!!errors.email}
                        helperText={errors.email}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label="Propósito del crédito"
                        value={form.proposito}
                        onChange={update('proposito')}
                        error={!!errors.proposito}
                        helperText={errors.proposito}
                        required
                      >
                        {PURPOSES.map((p) => (
                          <MenuItem key={p} value={p}>
                            {p}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label="Horario preferido de contacto"
                        value={form.horario}
                        onChange={update('horario')}
                      >
                        {CONTACT_TIMES.map((c) => (
                          <MenuItem key={c.value} value={c.value}>
                            {c.label}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={form.acepta}
                            onChange={update('acepta')}
                          />
                        }
                        label={
                          <Typography variant="body2">
                            Acepto los términos y autorizo el contacto comercial.
                          </Typography>
                        }
                      />
                      {errors.acepta && (
                        <Typography variant="caption" color="error" sx={{ ml: 4 }}>
                          {errors.acepta}
                        </Typography>
                      )}
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 3 }} />

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    justifyContent="flex-end"
                  >
                    <Button onClick={() => router.push('/')} color="inherit">
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      endIcon={<SendRoundedIcon />}
                    >
                      Enviar solicitud
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={5}>
              <Card sx={{ position: { md: 'sticky' }, top: { md: 90 } }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography variant="overline" color="text.secondary">
                    Resumen de tu simulación
                  </Typography>
                  {simulacion ? (
                    <Stack spacing={1.5} mt={1.5}>
                      <Row label="Monto" value={formatCLP(simulacion.amount)} />
                      <Row label="Plazo" value={`${simulacion.months} meses`} />
                      <Row
                        label="Meses de gracia"
                        value={
                          simulacion.graceMonths > 0
                            ? `${simulacion.graceMonths}`
                            : 'Sin gracia'
                        }
                      />
                      <Row
                        label="Tasa anual"
                        value={formatPercent(simulacion.annualRate)}
                      />
                      <Divider />
                      <Row
                        label="Cuota mensual"
                        value={formatCLP(simulacion.payment)}
                        strong
                      />
                      <Row
                        label="Total a pagar"
                        value={formatCLP(simulacion.totalPaid)}
                      />
                    </Stack>
                  ) : (
                    <Alert severity="info" sx={{ mt: 1 }}>
                      No hay simulación cargada. Vuelve al inicio para configurar
                      tu crédito.
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
}

function Row({ label, value, strong }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center">
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant={strong ? 'h6' : 'body2'}
        fontWeight={strong ? 700 : 600}
        color={strong ? 'primary.main' : 'text.primary'}
      >
        {value}
      </Typography>
    </Stack>
  );
}
