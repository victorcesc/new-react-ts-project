import { Box, Typography } from '@mui/material';
import packageJson from '../../../package.json';
import logo from '../../assets/logo.svg';
import { LoginForm } from './LoginForm';

export function LoginPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Box>
        <img src={logo} alt="Logo" width={200} />
      </Box>
      <Box>
        <LoginForm />
      </Box>
      <Typography marginTop="auto">v{packageJson.version}</Typography>
    </Box>
  );
}
