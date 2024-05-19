import { useEffect } from "react";
import { LoadingButton } from "@mui/lab";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { Button, Stack, Link, Typography } from "@mui/material";

import { FormProvider, RHFTextField } from "@app/components";
import { AppSections, RequestStatus, Strings } from "@app/constants";
import { PATH_AFTER_LOGIN } from "@app/configs";
import { AuthLayout } from "@app/layouts";
import { PATH_AUTH } from "@app/routes/paths";
import { login, setAppSection } from "@app/redux/slices";

import { LoginPageSchema } from "../validators";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { status } = useSelector((state) => state.auth.signIn);

  const methods = useForm({
    resolver: yupResolver(LoginPageSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (status === RequestStatus.SUCCESS) {
      // Navigate to the next page when loginSuccess
      navigate(PATH_AFTER_LOGIN);
    }
  }, [status, navigate]);

  const onSubmit = (form) => {
    dispatch(login(form));
  };

  useEffect(() => {
    dispatch(setAppSection(AppSections.profileSetupSection));
  });
  return (
    <AuthLayout title={Strings.page_title.login}>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2} p={2}>
          <Typography variant="h3">Login</Typography>
          <RHFTextField name="email" label={Strings.field.email} />
          <RHFTextField name="password" label={Strings.field.password} />
          <Link
            variant="body2"
            underline="always"
            color="inherit"
            sx={{ marginLeft: "auto !important", cursor: "pointer" }}
            onClick={() => navigate(PATH_AUTH.forgotPassword)}
          >
            {Strings.auth.forgotPassword}
          </Link>
          <LoadingButton
            variant="contained"
            type="submit"
            fullWidth
            loading={status === RequestStatus.RUNNING}
          >
            {Strings.button.login}
          </LoadingButton>
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate(PATH_AUTH.createAccount)}
          >
            {Strings.button.createAccount}
          </Button>
        </Stack>
      </FormProvider>

      <Typography variant="body2" textAlign="center">
        {Strings.messages.agreeMessage}
        <Link
          underline="always"
          sx={{ marginLeft: "auto !important", cursor: "pointer" }}
        >
          {Strings.links.termsAndConditions}
        </Link>
        {Strings.common.and}
        <Link
          underline="always"
          sx={{ marginLeft: "auto !important", cursor: "pointer" }}
        >
          {Strings.links.privacyPolicy}
        </Link>
      </Typography>
    </AuthLayout>
  );
};
export { Login };
