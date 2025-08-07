import React, { useState } from 'react';
import { loginUser } from '../components/authentication/user-service';
import { doLogin } from '../components/authentication/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import logo4 from '../assets/images/logo4.png';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setError('');
    const loginData = { email, password };

    loginUser(loginData)
      .then((data) => {
        doLogin(data, () => {
          window.dispatchEvent(new Event("roleChanged"));
          if (data.role === "ADMIN") {
            toast.success("Welcome Admin!");
            navigate("/admin");
          } else if (data.role === "SERVICE_PROVIDER") {
            toast.success("Welcome Service Provider!");
            navigate("/service-provider");
          } else {
            toast.success("Login successful!");
            navigate("/");
          }
        });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Login failed. Please check your credentials.");
      });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(120deg, #e0e7ff 0%, #f5f7fa 100%)',
      }}
    >
      <div
        className="shadow-lg rounded-4"
        style={{
          background: '#fff',
          minWidth: 350,
          maxWidth: 400,
          width: '100%',
          padding: '2.5rem 2rem',
          border: '1.5px solid #e0e0e0',
          boxShadow: '0 6px 32px 0 rgba(44,62,80,0.10), 0 1.5px 4px 0 rgba(44,62,80,0.08)',
        }}
      >
        <div className="text-center mb-4">
          <img src={logo4} alt="RapidHire Logo" style={{ height: 70, borderRadius: 10, marginBottom: 10, boxShadow: "0 2px 12px #e0e0e0" }} />
          <h2 className="mb-1 fw-bold" style={{ color: '#232526', letterSpacing: 1 }}>Sign in to Rapid Hire</h2>
          <div style={{ color: '#888', fontSize: 15, marginBottom: 8 }}>Welcome back! Please login to your account.</div>
        </div>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label htmlFor="email" className="form-label" style={{ fontWeight: 500 }}>Email address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter email"
              required
              autoFocus
              style={{ background: '#f8f9fa', borderRadius: 6, border: '1px solid #d1d5db' }}
            />
          </div>
          <div className="mb-2 text-start">
            <label htmlFor="password" className="form-label" style={{ fontWeight: 500 }}>Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                id="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
                required
                style={{ background: '#f8f9fa', borderRadius: 6, border: '1px solid #d1d5db' }}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                tabIndex={-1}
                style={{ borderRadius: "0 6px 6px 0" }}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <i className="bi bi-eye-slash"></i>
                ) : (
                  <i className="bi bi-eye"></i>
                )}
              </button>
            </div>
          </div>
          <div className="mb-3 text-end">
            <a href="/forgot-password" className="text-decoration-none" style={{ color: '#4B3BB6', fontWeight: 500, fontSize: 14 }}>
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="btn w-100 py-2"
            style={{
              fontWeight: 600,
              letterSpacing: 1,
              background: 'linear-gradient(90deg, #4B3BB6 0%, #6C63FF 100%)',
              border: 'none',
              borderRadius: 6,
              color: "#fff",
              fontSize: 17,
              boxShadow: "0 2px 8px #e0e0e0"
            }}
          >
            Login
          </button>
        </form>
        <div className="text-center mt-4" style={{ fontSize: 15 }}>
          <span>Don't have an account? </span>
          <a href="/register" className="text-decoration-none" style={{ color: '#4B3BB6', fontWeight: 600 }}>
            Register
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;