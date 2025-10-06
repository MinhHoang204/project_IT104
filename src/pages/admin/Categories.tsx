import React, { useState } from "react";
import "../../styles/admin.css";
import CategoryFormModal from "./CategoryFormModal";

interface Category {
  id: number;
  name: string;
  status: "active" | "inactive";
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "Điện thoại", status: "active" },
    { id: 2, name: "Laptop", status: "inactive" },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const openAddModal = () => {
    setEditingCategory(null);
    setModalVisible(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setModalVisible(true);
  };

  const handleSubmit = (data: { name: string; status: "active" | "inactive" }) => {
    if (editingCategory) {
      // Cập nhật
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id ? { ...c, ...data } : c
        )
      );
    } else {
      // Thêm mới
      const newCategory: Category = {
        id: Date.now(),
        name: data.name,
        status: data.status,
      };
      setCategories((prev) => [...prev, newCategory]);
    }
    setModalVisible(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa danh mục này?")) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div>
      <h1 className="page-title">Quản lý danh mục</h1>

      <button className="btn primary" onClick={openAddModal}>
        + Thêm danh mục
      </button>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên danh mục</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.name}</td>
                <td>
                  <span
                    className={`badge ${
                      cat.status === "active" ? "active" : "inactive"
                    }`}
                  >
                    {cat.status === "active" ? "Hoạt động" : "Ẩn"}
                  </span>
                </td>
                <td>
                  <button className="btn small" onClick={() => openEditModal(cat)}>
                    Sửa
                  </button>
                  <button
                    className="btn small danger"
                    onClick={() => handleDelete(cat.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CategoryFormModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleSubmit}
        initialData={editingCategory}
      />
    </div>
  );
}