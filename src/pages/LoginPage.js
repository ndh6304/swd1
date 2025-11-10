import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/auth/token", { username, password });
      const token = res.data?.result?.token;

      if (token) {
        localStorage.setItem("token", token);
        alert("Đăng nhập thành công!");
        window.location.href = "/products";
      } else {
        alert("Đăng nhập thất bại! Không tìm thấy token.");
      }
    } catch (err) {
      console.error(err);
      alert("Đăng nhập thất bại! Vui lòng kiểm tra lại thông tin.");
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
        <h2 style={titleStyle}>Đăng nhập</h2>
        <form onSubmit={handleLogin}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Tên đăng nhập</label>
            <input
              style={inputStyle}
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            Đăng nhập
          </button>
        </form>

        <div style={linkTextStyle}>
          Chưa có tài khoản?{" "}
          <a href="/register" style={linkStyle}>
            Đăng ký ngay
          </a>
        </div>
      </div>
    </div>
  );
}
