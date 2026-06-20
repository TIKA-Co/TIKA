import { SignUp } from "@clerk/react";
import { Link } from "react-router-dom";
import { clerkAppearance } from "../clerkAppearance";
import "../styles/auth.css";

export default function RegisterPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-brand">
          TIKA Notes
        </Link>
        <h1>Create your account</h1>
        <p className="auth-subtitle">
          Sign up with Google or email to get started
        </p>

        <SignUp
          routing="path"
          path="/register"
          signInUrl="/login"
          fallbackRedirectUrl="/"
          appearance={clerkAppearance}
        />

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
