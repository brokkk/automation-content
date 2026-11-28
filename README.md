# AI Content Pipeline

AI Content Pipeline brings RSS inputs, social post drafts, and editorial approvals into one dashboard. The repository contains a React/Vite frontend, an Express worker and API, and SQL for a Supabase workspace.

## Try the demo

Use Node.js 22.12 or later and run these commands from the repository root:

```sh
npm ci
npm run dev
```

Open [http://localhost:5173/demo](http://localhost:5173/demo). Select **Import sample RSS**, load the prepared draft, and edit the caption. Send it for review and choose **Approve** or **Reject**. A rejected draft can be revised and resubmitted.

The demo uses a fictional RSS article and a prepared caption. Your edits and approval decisions live in the current browser page. The demo works without a Supabase account or provider keys. When the app has no Supabase configuration, the root URL opens the demo as well.

For a frontend-only production build:

```sh
npm exec -- vite build
npm run preview
```

## Live workspace development

Use a disposable Supabase project with test data. The existing SQL includes permissive policies for development, and the server uses a service-role key. Review the database policies and server access controls before exposing a live workspace to users.

1. In the new Supabase project's SQL editor, apply [`supabase/schema.sql`](supabase/schema.sql), then [`supabase/migrate-v2.sql`](supabase/migrate-v2.sql) and [`supabase/migrate-v3-automation.sql`](supabase/migrate-v3-automation.sql). The separate `supabase/migrate.sql` is a destructive reset script.
2. Copy [`.env.example`](.env.example) to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Vite exposes `VITE_` variables to the browser. Keep service-role keys and production provider credentials in server-side configuration.
3. Copy [`server/.env.example`](server/.env.example) to `server/.env`. Set `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`, and configure the integrations you intend to use. Add an `OPENROUTER_API_KEY` to test live draft generation. Keep publishing credentials out of a trial workspace unless you intend to test publishing.
4. Install dependencies, build, and start the combined app.

   ```sh
   npm ci
   npm run build
   npm start
   ```

5. Open [http://localhost:3001](http://localhost:3001). The server serves the built dashboard and API on the same origin.

The [n8n workflow notes](docs/n8n-workflows.md) describe a separate automation setup.

## Feedback

If your team tries the pipeline, [open a GitHub issue](https://github.com/brokkk/automation-content/issues/new) with the step you tried, the expected behavior, and a reproducible example. Use fictional content and redact credentials from screenshots and logs.

## License

AI Content Pipeline is available under the [MIT License](LICENSE).
