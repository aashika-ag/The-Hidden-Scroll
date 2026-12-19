import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ScrollText, ArrowLeft, Flower2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import RegisterForm from "../../components/forms/RegisterForm";
import FallingPetals from "../../animations/FallingPetals";
import "./Auth.css";

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (values) => {
    setError("");
    setLoading(true);

    try {
      const user = await signUp(values);
      navigate(`/${user.role.toLowerCase()}`, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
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
          <Flower2 size={14} /> BEGIN YOUR STORY
        </span>

        <h1>Create Your Account</h1>
        <p className="auth-description">
          Your journey begins with a single step.
        </p>

        {error && <div className="auth-error">{error}</div>}

        <RegisterForm onSubmit={handleRegister} loading={loading} />

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </motion.section>

      <span className="auth-footer-text">THE HIDDEN SCROLL · SHINOBI TALES</span>
    </main>
  );
}