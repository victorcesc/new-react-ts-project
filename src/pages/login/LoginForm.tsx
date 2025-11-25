// import VisibilityIcon from '@mui/icons-material/Visibility';
// import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Box, Button, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useState } from 'react';
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { CustomButton } from '../../components/CustomButton/CustomButton';
// import { FormInputText } from '../../components/FormInputText';
// import { LanguageManager } from '../../constants/lang';
// import { useAuth } from '../../hooks/data/useAuth';
// import { useToggle } from '../../hooks/useToggle';
import { useLogin } from '../../hooks/useLogin';

// const translations = LanguageManager.getTranslations();

// const authFormSchema = z.object({
//   email: z.string().email(),
//   password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
// });

const LoginBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  gap: theme.spacing(6),
  maxWidth: '512px',
}));

const Title = styled(Typography)(({ theme }) => ({
  marginBottom: '16px',
  textAlign: 'center',
  color: theme.palette.primary.main,
}));

const InputGroup = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

export const LoginForm = () => {
  // const [showPassword, toggleShowPassword] = useToggle(false);

  const [formData, setFormData] = useState<{
    email: string;
    password: string;
  }>({
    email: '',
    password: '',
  });

  // const { login, loginStatus } = useAuth();

  // const credentialValidationParse = useCallback(
  //   ({ email, password }) => {
  //     clearErrors();
  //     let errors = [];

  //     const emailResult = authFormSchema
  //       .pick({ email: true })
  //       .safeParse({ email: enrollmentOrEmail });
  //     const enrollmentResult = authFormSchema
  //       .pick({ enrollment: true })
  //       .safeParse({ enrollment: enrollmentOrEmail });
  //     const passwordResult = authFormSchema
  //       .pick({ password: true })
  //       .safeParse({ password: password });

  //     if (!emailResult.success) {
  //       if (!enrollmentResult.success) {
  //         errors.push([
  //           "enrollmentOrEmail",
  //           translations.login.invalidEnrollmentOrEmail,
  //         ]);
  //       }
  //     }

  //     if (!passwordResult.success) {
  //       errors.push(["password", passwordResult.error.issues[0].message]);
  //     }

  //     // if there is errors
  //     if (errors.length > 0) {
  //       errors.forEach(([key, value]) => {
  //         setError(key, {
  //           type: "custom",
  //           message: value,
  //         });
  //       });

  //       return null;
  //     }

  //     return {
  //       email: emailResult.data?.email,
  //       enrollment: enrollmentResult.data?.enrollment,
  //       password: passwordResult.data?.password,
  //     };
  //   },
  //   [clearErrors, setError]
  // );

  const loginMutation = useLogin();

  const handleLogin = async (values: { email: string; password: string }) => {
    console.log('Attempting login with:', {
      email: values.email,
      password: '***',
    });
    try {
      const teste = await loginMutation.mutateAsync({
        email: values.email,
        password: values.password,
      });
      console.log('teste', teste);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <>
      <LoginBox>
        <Box>
          <Title variant="h5">Login</Title>
          <Typography variant="body2" align="center">
            Insira seu e-mail e senha para acessar o sistema
          </Typography>
        </Box>
        <InputGroup>
          <TextField
            name="Email"
            label="E-mail"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            disabled={loginMutation.isPending}
          />
          <TextField
            name="password"
            label="Senha"
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            disabled={loginMutation.isPending}
          />
          <Button
            fullWidth
            variant="contained"
            onClick={() => handleLogin(formData)}
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? 'Entrando...' : 'Entrar'}
          </Button>
          {/* Show error message if login fails */}
          {loginMutation.isError && (
            <Typography color="error" variant="body2" align="center">
              {loginMutation.error?.message || 'Erro ao fazer login'}
            </Typography>
          )}
          {/* <Link href="/login/recovery-password" color={"primary"} align="right">
            Esqueceu sua senha?
          </Link> */}
        </InputGroup>
      </LoginBox>
    </>
  );
};
