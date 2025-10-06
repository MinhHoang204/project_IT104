import React from 'react'

export default function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Đăng nhập</h2>
        <p className="auth-subtitle">
          Đăng nhập tài khoản để sử dụng dịch vụ
        </p>

        <form className="auth-form">
          <input type="email" placeholder="Email" className="auth-input" />
          <input type="password" placeholder="Mật khẩu" className="auth-input" />

          <label className="auth-checkbox">
            <input type="checkbox" /> Tôi đồng ý với{" "}
            <a href="#">chính sách và điều khoản</a>
          </label>

          <button type="submit" className="auth-button">
            Đăng nhập
          </button>
        </form>

        <p className="auth-switch">
          Chưa có tài khoản?{" "}
          <a href="/register" className="auth-link">
            Đăng ký ngay
          </a>
        </p>
      </div>
    </div>
  )
}
