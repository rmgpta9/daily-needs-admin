import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { Outlet } from "react-router";
import { Badge, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";

// ----------------------------------------------------------------

const steps = ["Requested", "Processing", "In-Transit", "Waiting For Pickup"];

const radiusStyles = {
  borderRadius: "50px",
  width: 25,
  height: 25,
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid",
  zIndex: 2,
};

const QontoConnector = styled(StepConnector)(() => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: "calc(-50% + 12px)",
    right: "calc(50% + 12px)",
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: "#7C69EF",
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: "#7C69EF",
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: "#D7D5E2",
    borderTopWidth: 2,
  },
}));

const QontoStepIconRoot = styled("div")(({ ownerState }) => ({
  color: "#D7D5E2",
  display: "flex",
  height: 22,
  alignItems: "center",
  alignItems: "center",
  ...(ownerState.active && {
    color: "#7C69EF",
  }),

  "& .QontoStepIcon-circle": {
    width: 15,
    height: 15,
    borderRadius: "50%",
    backgroundColor: "currentColor",
  },
}));

function QontoStepIcon(props) {
  const { active, completed, className } = props;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Stack sx={{ ...radiusStyles, color: "#7C69EF" }}>
          <Stack className="QontoStepIcon-circle" />
        </Stack>
      ) : (
        <Stack sx={{ ...radiusStyles }}>
          <Stack className="QontoStepIcon-circle" />
        </Stack>
      )}
    </QontoStepIconRoot>
  );
}

// ----------------------------------------------------------------
export default function StepperBar() {
  let i = 0;

  const activeIndex = 0;
  return (
    <>
      <Box sx={{ width: "100%", boxShadow: " 0px 4px 4px 0px #0000000D" }}>
        <Stepper
          activeStep={activeIndex}
          alternativeLabel
          connector={<QontoConnector />}
          sx={{ margin: "2vh 0" }}
        >
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel StepIconComponent={QontoStepIcon}>
                <Typography color={activeIndex >= index ? "primary" : "info"}>
                  {label}
                  <Badge
                    badgeContent={++i}
                    sx={{
                      margin: "0 0 5px 15px",
                      "& .MuiBadge-badge":
                        activeIndex >= index
                          ? {
                              color: "#FFFFFF",
                              backgroundColor: "#7C69EF",
                              width: "18px",
                              height: "16px",
                            }
                          : {
                              color: "#7C69EF",
                              backgroundColor: "#D7D5E2",
                              width: "18px",
                              height: "16px",
                            },
                    }}
                  />
                </Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      <Outlet />
    </>
  );
}
