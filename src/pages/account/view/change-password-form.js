import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import { Stack, Typography } from "@mui/material";

import { FormProvider, RHFTextField } from "@app/components";
import { RequestStatus, Strings } from "@app/constants";
import { changePassword } from "@app/redux/slices";

const ChangePasswordForm = () => {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.auth.changePassword);

  const methods = useForm({
    // resolver: yupResolver(ForgetPasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = (form) => {
    console.log(form);
    dispatch(changePassword(form));
  };
  return (
    <Stack width={"100%"}>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <Stack>
            <Typography>{Strings.field.oldPassword}</Typography>
            <RHFTextField
              name="oldPassword"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Stack>
            <Typography>{Strings.field.newPassword}</Typography>
            <RHFTextField
              name="newPassword"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Stack>
            <Typography>{Strings.field.confirmPassword}</Typography>
            <RHFTextField
              name="confirmNewPassword"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>

          <LoadingButton
            loading={status === RequestStatus.RUNNING}
            variant="contained"
            sx={{ width: "150px" }}
            type="submit"
          >
            {Strings.button.changePassword}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </Stack>
  );
};

export default ChangePasswordForm;
