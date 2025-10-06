import React from 'react'
import { NavLink } from 'react-router-dom'
import "../styles/admin.css"

export default function Sidebar() {
    const menuItems = [
       { 
        to: "/dashboard", 
        label: "Tổng quan", 
        icon: "📊" 
       },
       { 
        to: "/products", 
        label: "Sản phẩm", 
        icon: "📦" 
       },
       { 
        to: "/categories", 
        label: "Danh mục", 
        icon: "🗂️" 
       },
       { 
        to: "/orders", 
        label: "Đơn hàng", 
        icon: "🧾" 
       },
       { 
        to: "/users", 
        label: "Người dùng", 
        icon: "👥" 
       },
       { 
        to: "/settings", 
        label: "Cài đặt", 
        icon: "⚙️" 
       },
    ];
  return (
    <aside className="admin-sidebar">
      <div className="brand">E-Commerce</div>
      <nav className="menu">
        {menuItems.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            className={({ isActive }) =>
              `menu-link ${isActive ? "active" : ""}`
            }
          >
            <span className="icon">{m.icon}</span>
            <span className="label">{m.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">© {new Date().getFullYear()}</div>
    </aside>
  )
}
