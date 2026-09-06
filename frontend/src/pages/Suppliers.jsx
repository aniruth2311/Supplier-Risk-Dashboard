import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] =
  useState("");

  const [riskFilter, setRiskFilter] =
  useState("");

  const [formData, setFormData] = useState({
    supplier_name: "",
    country: "",
    category: "",
    contact_person: "",
    email: "",
    phone: "",
    contract_value: "",
    delivery_score: "",
  });

  const loadSuppliers = async () => {
    try {
      const response = await api.get("suppliers/");
      setSuppliers(response.data);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = (supplier) => {
    setEditId(supplier.id);

    setFormData({
      supplier_name: supplier.supplier_name,
      country: supplier.country,
      category: supplier.category,
      contact_person: supplier.contact_person,
      email: supplier.email,
      phone: supplier.phone,
      contract_value: supplier.contract_value,
      delivery_score: supplier.delivery_score,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await api.put(`suppliers/${editId}/`, formData, {
          headers: {
            Role: "ADMIN",
          },
        });

        alert("Supplier Updated Successfully");
      } else {
        await api.post("suppliers/", formData, {
          headers: {
            Role: "ADMIN",
          },
        });

        alert("Supplier Added Successfully");
      }

      setFormData({
        supplier_name: "",
        country: "",
        category: "",
        contact_person: "",
        email: "",
        phone: "",
        contract_value: "",
        delivery_score: "",
      });

      setEditId(null);

      loadSuppliers();
    } catch (error) {
      console.error(error);

      if (error.response) {
        console.log(error.response.data);
      }

      alert("Operation Failed");
    }
  };

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this supplier?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`suppliers/${id}/`, {
      headers: {
        Role: "ADMIN",
      },
    });

    alert("Supplier Deleted Successfully");

    loadSuppliers();
  } catch (error) {
    console.error(error);
    alert("Delete Failed");
  }
};

const filteredSuppliers = suppliers.filter(
  (supplier) => {

    const search =
      searchTerm.toLowerCase();

    const matchesSearch =

      supplier.supplier_name
        ?.toLowerCase()
        .includes(search) ||

      supplier.country
        ?.toLowerCase()
        .includes(search) ||

      supplier.category
        ?.toLowerCase()
        .includes(search) ||

      supplier.contact_person
        ?.toLowerCase()
        .includes(search) ||

      supplier.email
        ?.toLowerCase()
        .includes(search) ||

      supplier.phone
        ?.toLowerCase()
        .includes(search) ||

      supplier.risk_level
        ?.toLowerCase()
        .includes(search) ||

      String(
        supplier.delivery_score
      ).includes(search) ||

      String(
        supplier.risk_score
      ).includes(search) ||

      String(
        supplier.contract_value
      ).includes(search);

    const matchesRisk =
      riskFilter === ""
        ? true
        : supplier.risk_level ===
          riskFilter;

    return (
      matchesSearch &&
      matchesRisk
    );
  }
);

return (
    <DashboardLayout>
      <h1
        style={{
          color: "white",
          marginBottom: "35px",
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        Supplier Management
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          padding: "25px",
          borderRadius: "18px",
          marginBottom: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "650px",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.35)",
        }}
      >
        <input
          type="text"
          name="supplier_name"
          placeholder="Supplier Name"
          value={formData.supplier_name}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="text"
          name="contact_person"
          placeholder="Contact Person"
          value={formData.contact_person}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="number"
          name="contract_value"
          placeholder="Contract Value"
          value={formData.contract_value}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="number"
          name="delivery_score"
          placeholder="Delivery Score (0-100)"
          value={formData.delivery_score}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <button
          type="submit"
          style={{
            background: "#0ea5e9",
            color: "white",
            border: "none",
            padding: "14px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          {editId ? "Update Supplier" : "Add Supplier"}
        </button>
      </form>

<div
  style={{
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    flexWrap: "wrap",
  }}
>
  <input
    type="text"
    placeholder="Search Supplier..."
    value={searchTerm}
    onChange={(e) =>
      setSearchTerm(e.target.value)
    }
    style={{
      padding: "12px",
      borderRadius: "8px",
      border: "none",
      width: "250px",
    }}
  />

  <select
    value={riskFilter}
    onChange={(e) =>
      setRiskFilter(e.target.value)
    }
    style={{
      padding: "12px",
      borderRadius: "8px",
      border: "none",
      width: "180px",
    }}
  >
    <option value="">
      All Risk Levels
    </option>

    <option value="High">
      High
    </option>

    <option value="Medium">
      Medium
    </option>

    <option value="Low">
      Low
    </option>
  </select>
</div>

      <table
  style={{
    width: "100%",
    color: "white",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    borderCollapse: "collapse",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0px 8px 25px rgba(0,0,0,0.35)",
  }}
>
  <thead>
    <tr
      style={{
        background: "rgba(255,255,255,0.08)",
        textAlign: "center",
      }}
    >
      <th style={{ padding: "15px", minWidth: "160px" }}>
        Name
      </th>

      <th style={{ minWidth: "120px" }}>
        Country
      </th>

      <th style={{ minWidth: "140px" }}>
        Category
      </th>

      <th style={{ minWidth: "150px" }}>
        Contact Person
      </th>

      <th style={{ minWidth: "220px" }}>
        Email
      </th>

      <th style={{ minWidth: "130px" }}>
        Phone
      </th>

      <th style={{ minWidth: "160px" }}>
        Contract Value
      </th>

      <th style={{ minWidth: "150px" }}>
        Delivery Score
      </th>

      <th style={{ minWidth: "130px" }}>
        Risk Score
      </th>

      <th style={{ minWidth: "130px" }}>
        Risk Level
      </th>

      <th style={{ minWidth: "180px" }}>
        Actions
      </th>
    </tr>
  </thead>

  <tbody>
  {filteredSuppliers.length > 0 ? (
    filteredSuppliers.map((supplier) => (
      <tr
        key={supplier.id}
        style={{
          textAlign: "center",
          borderTop:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <td style={{ padding: "15px" }}>
          {supplier.supplier_name}
        </td>

        <td>{supplier.country}</td>

        <td>{supplier.category}</td>

        <td>{supplier.contact_person}</td>

        <td>{supplier.email}</td>

        <td>{supplier.phone}</td>

        <td>
          ₹
          {Number(
            supplier.contract_value
          ).toLocaleString()}
        </td>

        <td>
          {supplier.delivery_score}
        </td>

        <td>
          {supplier.risk_score}
        </td>

        <td>
          <span
            style={{
              fontWeight: "bold",
              color:
                supplier.risk_level === "High"
                  ? "#ef4444"
                  : supplier.risk_level ===
                    "Medium"
                  ? "#f59e0b"
                  : "#22c55e",
            }}
          >
            {supplier.risk_level}
          </span>
        </td>

        <td>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              onClick={() =>
                handleEdit(supplier)
              }
              style={{
                background: "#f59e0b",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                minWidth: "70px",
              }}
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(supplier.id)
              }
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                minWidth: "70px",
              }}
            >
              Delete
            </button>
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan="11"
        style={{
          padding: "25px",
          textAlign: "center",
          color: "#cbd5e1",
        }}
      >
        No matching suppliers found
      </td>
    </tr>
  )}
</tbody>
</table>
    </DashboardLayout>
  );
}

export default Suppliers;