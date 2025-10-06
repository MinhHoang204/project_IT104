import React, { useState, useEffect } from "react";

interface CategoryFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; status: "active" | "inactive" }) => void;
  initialData?: { name: string; status: "active" | "inactive" } | null;
}

const CategoryFormModal: React.FC<CategoryFormModalProps> = ({
  visible,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"active" | "inactive">("active");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setStatus(initialData.status);
    } else {
      setName("");
      setStatus("active");
    }
    setError("");
  }, [initialData, visible]);

  if (!visible) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("Tên danh mục không được để trống");
      return;
    }
    onSubmit({ name: name.trim(), status });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{initialData ? "Cập nhật danh mục" : "Thêm mới danh mục"}</h2>

        <div className="form-group">
          <label>Tên danh mục</label>
          <input
            type="text"
            value={name}
            placeholder="Nhập tên danh mục..."
            onChange={(e) => setName(e.target.value)}
          />
          {error && <p className="error">{error}</p>}
        </div>

        <div className="form-group">
          <label>Trạng thái</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "active" | "inactive")}
          >
            <option value="active">Hoạt động</option>
            <option value="inactive">Ẩn</option>
          </select>
        </div>

        <div className="modal-actions">
          <button className="btn primary" onClick={handleSubmit}>
            {initialData ? "Cập nhật" : "Thêm mới"}
          </button>
          <button className="btn" onClick={onClose}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryFormModal;