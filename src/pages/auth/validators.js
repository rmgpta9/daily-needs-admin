import * as Yup from "yup";

import { Strings } from "@app/constants";

// ----------------AddMobileNumberSchema-----------

export const AddMobileNumberSchema = Yup.object().shape({
  phoneNumber: Yup.string()
    .trim()
    .required(Strings.validation.fieldRequired(Strings.field.phoneNumber))
    .matches(
      /^(?:(?:\+|0{0,2})91(\s*[-]\s*)?|[0]?)?[6789]\d{9}$/,
      Strings.validation.invalidMobileNumber
    ),
});

// -----------------LoginPageSchema-------------------

export const LoginPageSchema = Yup.object().shape({
  email: Yup.string()
    .required(Strings.validation.fieldRequired(Strings.field.email))
    .email(Strings.validation.invalidEmail),
  password: Yup.string().required(
    Strings.validation.fieldRequired(Strings.field.password)
  ),
});

// -----------------ForgetPasswordSchema-------------------

export const ForgetPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .required(Strings.validation.fieldRequired(Strings.field.email))
    .email(Strings.validation.invalidEmail),
});
// -----------------ResetPasswordSchema-------------------

export const ResetPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .required(Strings.validation.fieldRequired(Strings.field.email))
    .email(Strings.validation.invalidEmail),
});

// ---------------------ProfileSetupSchema-----------------

export const ProfileSetupSchema = Yup.object().shape({
  userName: Yup.string().required(
    Strings.validation.fieldRequired(Strings.field.name)
  ),
});
