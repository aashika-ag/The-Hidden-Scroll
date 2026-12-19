import { useState } from "react";
import { Eye, EyeOff, User, Mail, Lock, ArrowRight } from "lucide-react";

export default function RegisterForm({ onSubmit, loading = false }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label htmlFor="register-name">Full Name</label>
      <div className="auth-input-wrap">
        <User size={18} />
        <input
          id="register-name"
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />
      </div>

      <label htmlFor="register-email">Email Address</label>
      <div className="auth-input-wrap">
        <Mail size={18} />
        <input
          id="register-email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />
      </div>

      <label htmlFor="register-password">Password</label>
      <div className="auth-input-wrap">
        <Lock size={18} />
        <input
          id="register-password"
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="At least 8 characters"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />
        <button
          type="button"
          className="auth-password-toggle"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <label htmlFor="register-confirm-password">Confirm Password</label>
      <div className="auth-input-wrap">
        <Lock size={18} />
        <input
          id="register-confirm-password"
          type="password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />
      </div>

      {error && <div className="auth-error">{error}</div>}

      <button className="auth-submit-btn" type="submit" disabled={loading}>
        {loading ? "Creating Account..." : "Create Account"}
        {!loading && <ArrowRight size={18} />}
      </button>
    </form>
  );
}