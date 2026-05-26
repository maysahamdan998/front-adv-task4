import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../../services/api"; 
import "./SignIn.css";

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // حالات للتعامل مع الأخطاء والتحميل أثناء طلب الـ API
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(false);

    // التحقق الأساسي قبل إرسال الطلب
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      
      const response = await apiService.login({ email, password });
      
      if (response && response.token) {
        localStorage.setItem("token", response.token);
        
        if (response.user) {
          localStorage.setItem("user", JSON.stringify(response.user));
        }

        navigate("/products");
      } else {
        setError("Invalid response from server. Token missing.");
      }
    } catch (err: any) {
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fx-auth-gradient-bg">
      <div className="fx-auth-card">
        <div className="fx-auth-logo">
          <span className="fx-logo-text">focal<span className="fx-logo-x">X</span></span>
        </div>

        <h2 className="fx-auth-title">SIGN IN</h2>
        <p className="fx-auth-subtitle">Enter your credentials to access your account</p>

        {/* عرض رسالة الخطأ إن وجدت   */}
        {error && <div className="fx-auth-error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="fx-auth-form">
          <div className="fx-input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required 
            />
          </div>

          <div className="fx-input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required 
            />
          </div>

          <button type="submit" className="fx-btn-auth-submit" disabled={loading}>
            {loading ? "Signing In..." : "SIGN IN"}
          </button>
        </form>

        <p className="fx-auth-footer">
          Don't have an account? <span className="fx-auth-link" onClick={() => navigate("/signup")}>Create one</span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;