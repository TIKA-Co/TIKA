import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";
import { Link } from "react-router-dom";
import "../styles/home.css";

export default function HomePage() {
  return (
    <div className="home-page">
      <header className="home-header">
        <Link to="/" className="home-brand">
          TIKA Notes
        </Link>
        <nav className="home-nav">
          <Show when="signed-out">
            <SignInButton mode="redirect" forceRedirectUrl="/">
              <button type="button" className="home-link home-link-button">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="redirect" forceRedirectUrl="/">
              <button type="button" className="home-button home-button-reset">
                Get started
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton afterSignOutUrl="/" />
          </Show>
        </nav>
      </header>

      <main className="home-main">
        <Show when="signed-out">
          <h1>Capture ideas, stay organized</h1>
          <p>
            TIKA Notes helps you save thoughts, images, and reminders in one
            place.
          </p>
          <div className="home-actions">
            <SignUpButton mode="redirect" forceRedirectUrl="/">
              <button type="button" className="home-button home-button-reset">
                Create free account
              </button>
            </SignUpButton>
            <SignInButton mode="redirect" forceRedirectUrl="/">
              <button type="button" className="home-link home-link-button">
                Sign in
              </button>
            </SignInButton>
          </div>
        </Show>

        <Show when="signed-in">
          <h1>Your notes</h1>
          <p>The notes UI will live here — you&apos;re signed in and ready.</p>
        </Show>
      </main>
    </div>
  );
}
