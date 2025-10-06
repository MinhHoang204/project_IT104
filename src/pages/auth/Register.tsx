import React from 'react'

export default function Register() {
  return (
     <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Đăng ký tài khoản</h2>
        <p className="auth-subtitle">
          Đăng ký tài khoản để sử dụng dịch vụ
        </p>

        <form className="auth-form">
          <input
            type="text"
            placeholder="Họ và tên đệm"
            className="auth-input"
          />
          <input type="text" placeholder="Tên" className="auth-input" />
          <input type="email" placeholder="Email" className="auth-input" />
          <input type="password" placeholder="Mật khẩu" className="auth-input" />
          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            className="auth-input"
          />

          <label className="auth-checkbox">
            <input type="checkbox" /> Tôi đồng ý với{" "}
            <a href="#">chính sách và điều khoản</a>
          </label>

          <button type="submit" className="auth-button">
            Đăng ký
          </button>
        </form>

        <p className="auth-switch">
          Đã có tài khoản?{" "}
          <a href="/login" className="auth-link">
            Đăng nhập
          </a>
        </p>
      </div>
    </div>
  )
}
