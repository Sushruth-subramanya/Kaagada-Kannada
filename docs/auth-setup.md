# Auth setup (LL-3)

## Flow
Browser -> Cognito -> Google -> Cognito -> code generation -> tokens (with PKCE)

## Config (not secret)
- Region: ap-southeast-2
- User pool ID: ap-southeast-2_Rj0NlNeRL
- App client ID: 7gf1qqcfht563tsgvjm9gd76sg
- Domain: https://ap-southeast-2rj0nlnerl.auth.ap-southeast-2.amazoncognito.com
- Callback: http://localhost:5173/callback
- Sign-out: http://localhost:5173/login
- Scopes: openid email profile

## Gotchas
- `nickname` is required, so it is mapped from Google `name`.
- `email` must map from `email`, not `email_verified`.

## Tested
- Code exchange returned tokens.
- Reusing a code returned `invalid_grant`.
