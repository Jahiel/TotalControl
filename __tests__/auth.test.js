import React from "react";
import { Alert, Image } from "react-native";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { router } from "expo-router";

import SignIn from "../app/(auth)/sign-in";
import SignUp from "../app/(auth)/sign-up";
import FormField from "../components/FormField";
import { icons } from "../constants";
import { createUser, signIn } from "../lib/appwrite";

jest.mock("../lib/appwrite", () => ({
  createUser: jest.fn(),
  signIn: jest.fn(),
}));

jest.mock("expo-router", () => ({
  Link: ({ children }) => children,
  router: { replace: jest.fn() },
}));

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Alert, "alert").mockImplementation(() => {});
});

test.each([
  ["sign-in", SignIn, "Se connecter", signIn],
  ["sign-up", SignUp, "S'inscrire", createUser],
])("%s does not submit empty fields", async (_, Screen, button, request) => {
  const { getAllByText } = render(<Screen />);

  fireEvent.press(getAllByText(button)[0]);

  await waitFor(() => expect(Alert.alert).toHaveBeenCalled());
  expect(request).not.toHaveBeenCalled();
  expect(router.replace).not.toHaveBeenCalled();
});

test("sign-up links to sign-in with the right label", () => {
  const { getByText } = render(<SignUp />);

  expect(getByText("Se connecter")).toBeTruthy();
});

test("password field has an icon in both states", () => {
  const { UNSAFE_getByType } = render(
    <FormField title="Password" value="" handleChangeText={() => {}} />
  );
  const icon = () => UNSAFE_getByType(Image);

  expect(icon().props.source).toBe(icons.eye);
  fireEvent.press(icon());
  expect(icons.eyeHide).toBeDefined();
  expect(icon().props.source).toBe(icons.eyeHide);
});
