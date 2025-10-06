import React from 'react'
import "../../styles/admin.css"

export default function Dashboard() {
  return (
    <div className="page">
      <h2>Tổng quan</h2>
      <div className="grid">
        <div className="card">Tổng số sản phẩm<br/><strong>128</strong></div>
        <div className="card">Đơn hàng hôm nay<br/><strong>24</strong></div>
        <div className="card">Doanh thu (tháng)<br/><strong>₫45,600,000</strong></div>
      </div>
    </div>
  )
}
