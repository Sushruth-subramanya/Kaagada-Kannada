const env = import.meta.env;

export const authConfig = {
  authority: env.VITE_COGNITO_AUTHORITY,
  client_id: env.VITE_COGNITO_CLIENT_ID,
  redirect_uri: `${window.location.origin}/callback`,
  response_type: "code",
  scope: "openid email profile",
};

export const logoutUrl = () =>
  `${env.VITE_COGNITO_DOMAIN}/logout?client_id=${env.VITE_COGNITO_CLIENT_ID}` +
  `&logout_uri=${encodeURIComponent(window.location.origin + "/login")}`;