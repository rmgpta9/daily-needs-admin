import { LoadingButton } from "@mui/lab";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Stack, Typography } from "@mui/material";

import { FormProvider, RHFTextField } from "@app/components";
import { Strings } from "@app/constants";
import { AuthLayout } from "@app/layouts";

import { resetPassword } from "@app/redux/slices";

const ResetPassword = () => {
  const dispatch = useDispatch();

  const methods = useForm({
    // resolver: yupResolver(ResetPasswordSchema),
    defaultValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (form) => {
    dispatch(resetPassword(form));
  };
  return (
    <AuthLayout title={Strings.page_title.resetPassword}>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2} p={2}>
          <Typography variant="h3">
            {Strings.page_title.resetPassword}
          </Typography>
          <RHFTextField name="otp" label={Strings.field.otp} />
          <RHFTextField name="newPassword" label={Strings.field.newPassword} />
          <RHFTextField
            name="confirmPassword"
            label={Strings.field.confirmPassword}
          />
          <LoadingButton variant="contained" type="submit" fullWidth>
            {Strings.button.confirm}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </AuthLayout>
  );
};
export { ResetPassword };
