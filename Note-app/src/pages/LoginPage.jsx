import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";
import { clerkAppearance } from "../clerkAppearance";
import "../styles/auth.css";

export default function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-brand">
          TIKA Notes
        </Link>
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Sign in to continue to your notes</p>

        <SignIn
          routing="path"
          path="/login"
          signUpUrl="/register"
          fallbackRedirectUrl="/"
          appearance={clerkAppearance}
        />

        <p className="auth-footer">
          Don&apos;t have an account?{" "}
          <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}
