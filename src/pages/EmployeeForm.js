import React, { useState } from "react";

const states = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan",
  "Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal"
];

function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [state, setState] = useState("");
  const [active, setActive] = useState(true);

  const handleSubmit = () => {
    if (!name || !gender || !dob || !state) {
      alert("All fields required");
      return;
    }

    addEmployee({ name, gender, dob, state, active });
    setName("");
    setGender("");
    setDob("");
    setState("");
    setActive(true);
  };

  return (
    <div>
      <h3>Add Employee</h3>

      <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
      <br /><br />

      <select value={gender} onChange={e => setGender(e.target.value)}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>
      <br /><br />

      <input type="date" value={dob} onChange={e => setDob(e.target.value)} />
      <br /><br />

      <select value={state} onChange={e => setState(e.target.value)}>
        <option value="">Select State</option>
        {states.map(s => <option key={s}>{s}</option>)}
      </select>
      <br /><br />

      <label>
        Active
        <input type="checkbox" checked={active} onChange={() => setActive(!active)} />
      </label>
      <br /><br />

      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}

export default EmployeeForm;