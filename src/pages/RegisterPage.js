import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    firstName: "",
    lastName: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/users", form);
      alert("Đăng ký thành công!");
      window.location.href = "/login";
    } catch {
      alert("Đăng ký thất bại!");
    }
  };

  const colors = {
    primary: "#4F46E5",
    primaryHover: "#4338CA",
    background: "#F9FAFB",
    white: "#FFFFFF",
    border: "#E5E7EB",
    text: "#111827",
    textLight: "#6B7280",
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: colors.background,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: "20px",
  };

  const cardStyle = {
    backgroundColor: colors.white,
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07)",
    width: "100%",
    maxWidth: "450px",
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "30px",
    color: colors.text,
    fontSize: "28px",
    fontWeight: "600",
  };

  const formGroupStyle = {
    marginBottom: "20px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "500",
    color: colors.text,
    marginBottom: "8px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: `2px solid ${colors.border}`,
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.2s",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: colors.primary,
    color: colors.white,
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
    marginTop: "10px",
  };

  const linkTextStyle = {
    textAlign: "center",
    marginTop: "24px",
    fontSize: "14px",
    color: colors.textLight,
  };

  const linkStyle = {
    color: colors.primary,
    textDecoration: "none",
    fontWeight: "500",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Đăng ký tài khoản</h2>
        <form onSubmit={handleSubmit}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Tên đăng nhập</label>
            <input
              style={inputStyle}
              placeholder="Nhập tên đăng nhập"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Email</label>
            <input
              style={inputStyle}
              type="email"
              placeholder="Nhập email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Mật khẩu</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Nhập mật khẩu"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Họ</label>
            <input
              style={inputStyle}
              placeholder="Nhập họ"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              required
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Tên</label>
            <input
              style={inputStyle}
              placeholder="Nhập tên"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              required
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
          </div>

          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={(e) =>
              (e.target.style.backgroundColor = colors.primaryHover)
            }
            onMouseLeave={(e) =>
              (e.target.style.backgroundColor = colors.primary)
            }
          >
            Đăng ký
          </button>
        </form>

        <div style={linkTextStyle}>
          Đã có tài khoản?{" "}
          <a href="/login" style={linkStyle}>
            Đăng nhập
          </a>
        </div>
      </div>
    </div>
  );
}
