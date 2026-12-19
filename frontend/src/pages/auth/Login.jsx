import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ScrollText, ArrowLeft, Flower2, Users, ClipboardCheck, Shield } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import LoginForm from "../../components/forms/LoginForm";
import { seedJudgePreviewData } from "../../services/judgeService";
import FallingPetals from "../../animations/FallingPetals";
import "./Auth.css";

export default function Login() {
  const { signIn, signInAsPreview } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (values) => {
    setError("");
    setLoading(true);

    try {
      const user = await signIn(values);
      const destination =
        location.state?.from?.pathname || `/${user.role.toLowerCase()}`;

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = (role) => {
    setError("");
    if (role === "JUDGE") seedJudgePreviewData();
    const user = signInAsPreview(role);
    navigate(location.state?.from?.pathname || `/${user.role.toLowerCase()}`, { replace: true });
  };

  return (
    <main className="auth-page">
      <FallingPetals count={12} />

      <Link to="/" className="auth-back-link">
        <ArrowLeft size={17} /> Back to Home
      </Link>

      <motion.section
        className="auth-card"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-symbol">
          <ScrollText size={30} />
        </div>

        <span className="auth-eyebrow">
          <Flower2 size={14} /> YOUR JOURNEY CONTINUES
        </span>

        <h1>Welcome Back</h1>
        <p className="auth-description">
          Enter your credentials and return to your realm.
        </p>

        {error && <div className="auth-error">{error}</div>}

        <LoginForm onSubmit={handleLogin} loading={loading} />

        <div className="local-preview" aria-label="Open a local portal preview">
          <div className="local-preview-heading">
            <strong>Explore without a backend</strong>
            <span>Local preview only · no password · judge includes removable sample data</span>
          </div>
          <div className="local-preview-actions">
            <button type="button" onClick={() => handlePreview("PARTICIPANT")}><Users size={15} /> Participant</button>
            <button type="button" onClick={() => handlePreview("JUDGE")}><ClipboardCheck size={15} /> Judge</button>
            <button type="button" onClick={() => handlePreview("ADMIN")}><Shield size={15} /> Admin</button>
          </div>
        </div>

        <p className="auth-switch">
          New to the journey? <Link to="/register">Create an account</Link>
        </p>
      </motion.section>

      <span className="auth-footer-text">THE HIDDEN SCROLL · SHINOBI TALES</span>
    </main>
  );
}
