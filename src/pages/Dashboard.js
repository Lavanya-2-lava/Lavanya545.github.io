import React, { useState } from "react";

const statesOfIndia = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal"
];

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    state: "",
    active: true,
    image: ""
  });

  const [search, setSearch] = useState("");
  const [filterGender, setFilterGender] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  // 🔹 ADD / UPDATE
  const handleSubmit = () => {
    if (!form.name || !form.gender || !form.dob || !form.state) {
      alert("All fields required");
      return;
    }

    if (editIndex !== null) {
      const updated = [...employees];
      updated[editIndex] = form;
      setEmployees(updated);
      setEditIndex(null);
    } else {
      setEmployees([...employees, form]);
    }

    setForm({ name: "", gender: "", dob: "", state: "", active: true, image: "" });
  };

  // 🔹 DELETE WITH CONFIRMATION
  const deleteEmployee = (index) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setEmployees(employees.filter((_, i) => i !== index));
    }
  };

  // 🔹 EDIT
  const editEmployee = (index) => {
    setForm(employees[index]);
    setEditIndex(index);
  };

  // 🔹 PRINT SINGLE ROW
  const printEmployee = (emp, id) => {
    const w = window.open("", "", "width=600,height=400");
    w.document.write(`
      <h2>Employee #${id}</h2>
      <p>Name: ${emp.name}</p>
      <p>Gender: ${emp.gender}</p>
      <p>DOB: ${emp.dob}</p>
      <p>State: ${emp.state}</p>
      <p>Status: ${emp.active ? "Active" : "Inactive"}</p>
      ${emp.image ? <img src="${emp.image}" width="100"/> : ""}
    `);
    w.print();
  };

  // 🔹 FILTER
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase()) &&
    (filterGender === "All" || emp.gender === filterGender) &&
    (filterStatus === "All" || (filterStatus === "Active" ? emp.active : !emp.active))
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Employee Management Dashboard</h2>

      {/* 🔹 SUMMARY */}
      <p><b>Total:</b> {employees.length}</p>
      <p>
        <b>Active:</b> {employees.filter(e => e.active).length} |
        <b> Inactive:</b> {employees.filter(e => !e.active).length}
      </p>

      <hr />

      {/* 🔹 ADD / EDIT FORM */}
      <h3>{editIndex !== null ? "Edit Employee" : "Add Employee"}</h3>

      <input placeholder="Full Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      /><br /><br />

      <select value={form.gender}
        onChange={e => setForm({ ...form, gender: e.target.value })}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select><br /><br />

      <input type="date"
        value={form.dob}
        onChange={e => setForm({ ...form, dob: e.target.value })}
      /><br /><br />

      <select value={form.state}
        onChange={e => setForm({ ...form, state: e.target.value })}>
        <option value="">Select State</option>
        {statesOfIndia.map(s => <option key={s}>{s}</option>)}
      </select><br /><br />

      <input type="file"
        onChange={e => setForm({ ...form, image: URL.createObjectURL(e.target.files[0]) })}
      /><br />
      {form.image && <img src={form.image} width="60" />}<br />

      <label>
        <input type="checkbox"
          checked={form.active}
          onChange={e => setForm({ ...form, active: e.target.checked })}
        /> Active
      </label><br /><br />

      <button onClick={handleSubmit}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <hr />

      {/* 🔹 SEARCH & FILTER */}
      <h3>Search & Filter</h3>
      <input placeholder="Search by name"
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setFilterGender(e.target.value)}>
        <option>All</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <select onChange={e => setFilterStatus(e.target.value)}>
        <option>All</option>
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <hr />

      {/* 🔹 EMPLOYEE LIST */}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Profile</th>
            <th>Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((emp, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{emp.image && <img src={emp.image} width="40" />}</td>
              <td>{emp.name}</td>
              <td>{emp.gender}</td>
              <td>{emp.dob}</td>
              <td>{emp.state}</td>
              <td>{emp.active ? "Active" : "Inactive"}</td>
              <td>
                <button onClick={() => editEmployee(index)}>Edit</button>
                <button onClick={() => deleteEmployee(index)}>Delete</button>
                <button onClick={() => printEmployee(emp, index + 1)}>Print</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={() => {
        localStorage.removeItem("login");
        window.location.href = "/login";
      }}>Logout</button>
    </div>
  );
}

export default Dashboard;