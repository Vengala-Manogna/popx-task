import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();

  return (
    <div className="screen">
      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button className="primary" onClick={() => nav("/signup")}>
        Create Account
      </button>

      <button className="secondary" onClick={() => nav("/login")}>
        Already Registered? Login
      </button>
    </div>
  );
}