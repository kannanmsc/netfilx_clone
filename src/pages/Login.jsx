import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!email || !password) {
      setError("Email and Password are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (res.data.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-black bg-opacity-80 p-10 rounded-md w-[350px]">
        <h1 className="text-white text-3xl font-bold mb-6">Sign In</h1>

        {error && (
          <p className="bg-red-600 text-white p-2 mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email or phone number"
            className="p-3 rounded bg-gray-700 text-white outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-gray-700 text-white outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="bg-red-600 text-white py-3 rounded font-semibold">
            Sign In
          </button>
        </form>

        <p className="text-gray-400 mt-4 text-sm">
          New to Netflix? <span className="text-white cursor-pointer">Sign up now.</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
