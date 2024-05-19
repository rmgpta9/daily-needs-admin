/* eslint-disable no-unused-vars */
import { useState, useRef } from "react";
import { Stack, TextField } from "@mui/material";

const OTPForm = ({ length, onChange }) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputRefs = Array(length)
    .fill()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    .map((_, index) => useRef(null));

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < length - 1 && value !== "") {
        inputRefs[index + 1].current.focus();
      }

      // Call the onChange prop with the updated OTP array
      onChange(newOtp);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs[index - 1].current.focus();
    }
  };

  return (
    <Stack
      direction="row"
      justifyContent="space-around"
      textAlign="center"
      spacing={1}
    >
      {otp.map((digit, index) => (
        <TextField
          key={index}
          inputRef={inputRefs[index]}
          value={digit}
          variant="outlined"
          type="text"
          maxLength={1}
          autoFocus={index === 0}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          inputProps={{ style: { textAlign: "center" } }}
        />
      ))}
    </Stack>
  );
};

export { OTPForm };
