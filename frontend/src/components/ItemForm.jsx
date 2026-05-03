import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      category: "",
      price: "",
      description: "",
      imageUrl: "",
      couponCode: "",  // NEW FIELD
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Automatically convert coupon code to uppercase
    const newValue = name === "couponCode" ? value.toUpperCase() : value;
    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      {/* NEW COUPON CODE FIELD */}
      <label>Coupon Code</label>
      <input
        name="couponCode"
        value={formData.couponCode}
        onChange={handleChange}
        placeholder="e.g., SAVE20, DISCOUNT10"
        required
      />
      <small style={{ marginTop: "-10px", marginBottom: "10px", display: "block", color: "#666" }}>
        Coupon code will be automatically converted to uppercase
      </small>

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;