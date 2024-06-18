import { useForm } from "react-hook-form";
import { Dialog, Stack, Typography } from "@mui/material";

import { FormProvider, RHFTextField } from "@app/components";
import { Strings } from "@app/constants";

const AddItemPopup = ({ open }) => {
  const methods = useForm({
    defaultValues: {
      name: "",
      sku: "",
    },
  });

  return (
    <FormProvider methods={methods}>
      <Dialog open={open}>
        <Stack m={4} alignContent="center" width="70vh">
          <Typography variant="h5">{Strings.page_title.addNewItem}</Typography>
          <Stack mt={4}>
            <Typography
              style={{
                marginBottom: 5,
              }}
            >
              Name
            </Typography>
            <RHFTextField
              name="name"
              placeholder={"eg. Tea, Coffee, Sugar, etc."}
              inputProps={{
                style: {
                  padding: "10px 14px",
                  overflow: "auto",
                  overflowX: "hidden",
                },
              }}
            />
          </Stack>
          <Stack mt={4}>
            <Typography
              style={{
                marginBottom: 5,
              }}
            >
              SKU
            </Typography>
            <RHFTextField
              name="sku"
              placeholder={"D-293TX"}
              inputProps={{
                style: {
                  padding: "10px 14px",
                  overflow: "auto",
                  overflowX: "hidden",
                },
              }}
            />
          </Stack>
        </Stack>
      </Dialog>
    </FormProvider>
  );
};

export default AddItemPopup;
