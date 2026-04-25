'use client';

import * as React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Stack,
  Button,
  Avatar,
  Container,
} from '@mui/material';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';

export default function AppBarTop() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 68 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" flexGrow={1}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
              <AccountBalanceRoundedIcon fontSize="small" />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight={700} lineHeight={1.1}>
                Banco Demo
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Simulador de crédito de consumo
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <Button
              size="small"
              startIcon={<SupportAgentRoundedIcon />}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Hablar con un ejecutivo
            </Button>
            <Button variant="outlined" size="small">
              Iniciar sesión
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
