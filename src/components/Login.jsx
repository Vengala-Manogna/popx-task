import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <div className="screen">
      <h2>Signin to your PopX account</h2>
      <input placeholder="Email Address" />
      <input type="password" placeholder="Password" />
      <button className="gray" onClick={() => nav("/profile")}>
        Login
      </button>
    </div>
  );
}