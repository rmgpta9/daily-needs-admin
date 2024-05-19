import { FormProvider, RHFTextField } from "@app/components";
import { Strings } from "@app/constants";
import { AuthLayout } from "@app/layouts";
import { PATH_AUTH } from "@app/routes/paths";
import { Button, Stack, Link, Typography } from "@mui/material";
// import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

// import { RHFTextField, FormProvider } from "@app/components";
// import { Strings } from "@app/constants";
// import { SignUpPageSchema } from "../validators";

const SignUp = () => {
  const navigate = useNavigate();

  const methods = useForm({
    // resolver: yupResolver(SignUpPageSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (form) => {
    console.log(form);
    navigate(PATH_AUTH.login);
  };
  return (
    <AuthLayout title={Strings.page_title.signUp}>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2} p={2}>
          <Typography variant="h3">SignUp</Typography>
          <RHFTextField name="name" label={Strings.field.name} />
          <RHFTextField name="phonenumber" label={Strings.field.phoneNumber} />
          <RHFTextField name="email" label={Strings.field.email} />
          <RHFTextField name="password" label={Strings.field.password} />
          <RHFTextField
            name="confirmPassword"
            label={Strings.field.confirmPassword}
          />
          <Button variant="contained" type="submit" fullWidth>
            {Strings.button.submit}
          </Button>
        </Stack>
      </FormProvider>
    </AuthLayout>
  );
};
export { SignUp };
