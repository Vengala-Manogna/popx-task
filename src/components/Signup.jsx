import { useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();

  return (
    <div className="screen">
      <h2>Create your PopX account</h2>

      <input placeholder="Full Name" />
      <input placeholder="Phone Number" />
      <input placeholder="Email Address" />
      <input type="password" placeholder="Password" />
      <input placeholder="Company Name" />

      <div>
        <label><input type="radio" name="agency" defaultChecked /> Yes</label>
        <label style={{ marginLeft: "10px" }}>
          <input type="radio" name="agency" /> No
        </label>
      </div>

      <button className="primary" onClick={() => nav("/profile")}>
        Create Account
      </button>
    </div>
  );
}