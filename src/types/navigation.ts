// src/types/navigation.ts
export type RootStackParamList = {
  // Splash and onboarding
  Splash: undefined;
  onboardingscreen: undefined;

  // Main stacks and common screens
  parent: undefined;
  settings: undefined;
  account: undefined;
  login: undefined;
  register: undefined;
  myprofile: undefined;
  notifications: undefined;

  // Informational screens
  aboutusscreen: undefined;
  privacyscreen: undefined;
  tncscreen: undefined;
  disclaimerscreen: undefined;

  // Blog and chat
  blogdetails: { blogId?: string } | undefined;
  chatwithmentorscreen: undefined;

  // Account/email flows
  emailupdate: undefined;
  newemail: undefined;
  newemailotp: undefined;
  verifyotp: undefined;

  // Auth/reset flows
  otpscreen: undefined;
  forgotpassword: undefined;
  setnewpassword: undefined;
  forgotpasswordotp: undefined;
  resetpassword: undefined;

  // Web and policy
  webview: { title: string; url: string };
  privacypolicy: undefined;

  // Tools and support
  forexwebviewscreen: undefined;
  contactsupport: undefined;

  // Legacy/other
  WidgetsScreen: undefined;
};
