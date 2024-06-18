/* eslint-disable jsx-a11y/alt-text */
import { useForm } from "react-hook-form";
import { Button, Stack, Typography } from "@mui/material";

import { FormProvider, RHFTextField } from "@app/components";
import { Strings } from "@app/constants";

const SettingsForm = () => {
  const methods = useForm({
    // resolver: yupResolver(ForgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (form) => {
    console.log(form);
  };
  return (
    <Stack width={"100%"}>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack flexDirection={"row"} sx={{ mb: 2 }}>
          <img
            style={{ height: "70px", borderRadius: "50px" }}
            src="https://carpatin-dashboard.devias.io/assets/avatars/avatar-chen-simmons.jpg"
          />
          <Button variant="outlined" sx={{ height: "30px", ml: 2, mr: 2 }}>
            {Strings.button.change}
          </Button>
          <Button sx={{ height: "30px", color: "grey" }}>
            {Strings.button.delete}
          </Button>
        </Stack>
        <Stack spacing={2}>
          <Stack>
            <Typography>{Strings.field.name}</Typography>
            <RHFTextField
              name="name"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Stack>
            <Typography>{Strings.field.email}</Typography>
            <RHFTextField
              name="email"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Stack>
            <Typography>{Strings.field.jobTitle}</Typography>
            <RHFTextField
              name="jobTitle"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Stack>
            <Typography>{Strings.field.companyName}</Typography>
            <RHFTextField
              name="companyName"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Stack>
            <Typography>{Strings.field.companySize}</Typography>
            <RHFTextField
              name="companySize"
              InputProps={{
                style: {
                  height: " 40px",
                },
              }}
            />
          </Stack>
          <Button variant="contained" sx={{ width: "150px" }}>
            {Strings.button.saveSettings}
          </Button>
        </Stack>
      </FormProvider>
    </Stack>
  );
};

export default SettingsForm;
