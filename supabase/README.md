# Supabase

This directory holds the local configuration for your Supabase project, along with the migrations, functions, and seed data you add over time. Commit it to version control, but leave out local CLI state such as `.temp/` and any file with secrets, like `functions/.env`.

Run `supabase --help` to see what the CLI can do, or read the [local development guide](https://supabase.com/docs/guides/local-development).

[Supabase](https://supabase.com) is an open source Postgres development platform.

## Passkey sign-in

The app uses Supabase Auth for passkey sign-in. A passkey can be unlocked with the PIN or biometric already configured on the device, so the phone does not need to be nearby. Passkey support is experimental in Supabase and may change.

### Local setup

1. Start a local Supabase project with `supabase start`.
2. Add the local API URL and public anon key to a root `.env` file, using `.env.example` as a template. Never put a Supabase secret/service-role key in a browser environment variable.
3. Run the app with `npm run dev` at `http://localhost:5173`. The local Auth config enables passkeys for that origin and uses `localhost` as its relying-party ID.
4. Create a confirmed email user in Supabase Auth. The sign-in page sends a one-time email link only for existing accounts.
5. Sign in with the email link, select **Add a passkey**, and follow the browser prompt.

### Production setup

1. In the Supabase Dashboard, enable **Authentication → Passkeys**.
2. Set the relying-party display name to `JAQARIZ`, relying-party ID to `gov.jaqariz.com`, and allowed origin to `https://gov.jaqariz.com`. These must match the deployed site's exact hostname. Keep the relying-party ID stable; changing it invalidates previously registered passkeys.
3. Set the Auth Site URL to `https://gov.jaqariz.com` and add that exact URL to the Auth redirect allow list.
4. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the deployment environment (for example, Netlify's build environment), then redeploy. Use a public publishable/anon key only.
5. Configure a production email provider and create/confirm your account in Supabase Auth. Sign in once with the email link and register a passkey. Later, choose **Sign in with a passkey**.

The app currently stores its demo content in browser storage; Supabase passkeys authenticate the account but do not move or protect that demo data on a server. Any future server-side user data must be protected by database policies (RLS) and must never rely only on the browser's UI state.

## CEO Gov assistant deployment

`functions/gov-assistant` replaces the existing `gov-assistant` Edge Function called by the live CEO assistant. The GitHub Actions workflow deploys only this Supabase function; it does not deploy or change the separate Netlify frontend.

Configure these values in the GitHub repository:

- **Actions secret `GEMINI_API_KEY`**: a Gemini API key.
- **Actions secret `SUPABASE_ACCESS_TOKEN`**: a scoped Supabase access token with `edge_functions_secrets_write` and `edge_functions_write`; `projects_read` may also be required.
- Optional **Actions variable `SUPABASE_PROJECT_REF`**: defaults to the existing project ref `tnbuimvqrfnyvuojpzga`.
- Optional **Actions variable `GEMINI_MODEL`**: model name; defaults to `gemini-2.5-flash`.

Push changes to `main` under `supabase/functions/gov-assistant/` to deploy. The workflow transfers `GEMINI_API_KEY` from GitHub Secrets to Supabase Edge Function Secrets, then deploys the function. The key is never committed to the repository. A manual run is also available from the repository's **Actions** tab.

The function requires the authenticated `ceo@jaqariz.com` account and MFA assurance level 2. It reads memories through the user's RLS-scoped Supabase client, selects up to five text-matched memories as context, and never reads or sends private documents. The current message and selected memories are sent to Gemini with interaction storage disabled; this still means Google processes that content to generate a response. No other backend is introduced.
