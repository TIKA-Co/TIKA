import { useAuth, UserButton } from "@clerk/react";
import { Link } from "react-router-dom";
import "../styles/home.css";

export default function HomePage() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <Link to="/" className="home-brand">
          TIKA Notes
        </Link>
        <nav className="home-nav">
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <>
              <Link to="/login" className="home-link">
                Sign in
              </Link>
              <Link to="/register" className="home-button">
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      <main className="home-main">
        {isSignedIn ? (
          <>
            <h1>Your notes</h1>
            <p>The notes UI will live here — you&apos;re signed in and ready.</p>
          </>
        ) : (
          <>
            <h1>Capture ideas, stay organized</h1>
            <p>
              TIKA Notes helps you save thoughts, images, and reminders in one
              place.
            </p>
            <div className="home-actions">
              <Link to="/register" className="home-button">
                Create free account
              </Link>
              <Link to="/login" className="home-link">
                Sign in
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
