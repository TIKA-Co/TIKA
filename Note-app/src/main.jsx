import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const root = createRoot(document.getElementById("root"));

if (!publishableKey) {
  root.render(
    <StrictMode>
      <div className="setup-error">
        <h1>Clerk is not configured</h1>
        <p>
          Run the Clerk CLI from the <code>Note-app</code> folder to pull your
          keys automatically:
        </p>
        <pre>{`clerk auth login
clerk init --app app_3FPtZL7cBkCqK9VkSndIz7KrvVp
clerk env pull`}</pre>
        <p>
          Or create <code>Note-app/.env</code> manually with your publishable
          key:
        </p>
        <pre>VITE_CLERK_PUBLISHABLE_KEY=pk_test_...</pre>
        <p>
          Get the key from{" "}
          <a
            href="https://dashboard.clerk.com"
            target="_blank"
            rel="noreferrer"
          >
            dashboard.clerk.com
          </a>{" "}
          → your app → API Keys. Then restart the dev server.
        </p>
      </div>
    </StrictMode>
  );
} else {
  root.render(
    <StrictMode>
      <ClerkProvider
        publishableKey={publishableKey}
        signInUrl="/login"
        signUpUrl="/register"
        afterSignOutUrl="/"
      >
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ClerkProvider>
    </StrictMode>
  );
}
