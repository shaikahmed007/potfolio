# Portfolio AI Chat setup

The chat answers questions using the portfolio facts in `netlify/functions/portfolio-chat.mjs`. Update that text when your portfolio changes.

## Enable on Netlify

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. In the Netlify site dashboard, open **Environment variables** and add `GEMINI_API_KEY` with your key. Make it available to Functions.
3. Optionally set `GEMINI_MODEL` to a supported Gemini model ID. The default is `gemini-3.5-flash-lite`.
4. Deploy the branch through Netlify or merge the pull request and let the connected site deploy.
5. Open the deployed site, select **AI Chat**, and ask about the projects or skills.

Keep the key in Netlify's environment variables. Gemini usage is subject to your Google project quotas and pricing.

## Local preview

Use the Netlify CLI from the project root with `netlify dev` and provide `GEMINI_API_KEY` in the local environment. Open the URL printed by the CLI. A plain static file preview cannot run the function.

## Troubleshooting

If chat is unavailable, check that the deployment includes the Netlify Function, that the environment variable is available to Functions, and that the selected Gemini model is available to your Google project. Review the function logs in Netlify for deployment and runtime errors.
