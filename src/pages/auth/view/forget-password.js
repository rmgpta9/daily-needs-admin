import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { LoadingButton } from "@mui/lab";
import { Button, Stack, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";

import { FormProvider, RHFTextField } from "@app/components";
import { RequestStatus, Strings } from "@app/constants";
import { AuthLayout } from "@app/layouts";
import { PATH_AUTH } from "@app/routes/paths";
import { forgetPassword } from "@app/redux/slices";

import { ForgetPasswordSchema } from "../validators";

const ForgetPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { status } = useSelector((state) => state.auth.forgetPasswordOtp);

  const methods = useForm({
    resolver: yupResolver(ForgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  useEffect(() => {
    if (status === RequestStatus.SUCCESS) {
      navigate(PATH_AUTH.resetPassword);
    }
  }, [navigate, status]);

  const onSubmit = (form) => {
    console.log(form);
    dispatch(forgetPassword(form));
  };
  return (
    <AuthLayout title={Strings.page_title.forgetPassword}>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        <Typography variant="h3">{Strings.page_title.forgetPassword}</Typography>
        <Stack spacing={2} p={2}>
          <RHFTextField name="email" label={Strings.field.email} />
          <LoadingButton
            variant="contained"
            type="submit"
            fullWidth
            loading={status === RequestStatus.RUNNING}
          >
            {Strings.button.submit}
          </LoadingButton>
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate(PATH_AUTH.login)}
            disabled={status === RequestStatus.RUNNING}
          >
            {Strings.button.goBack}
          </Button>
        </Stack>
      </FormProvider>
    </AuthLayout>
  );
};
export { ForgetPassword };
