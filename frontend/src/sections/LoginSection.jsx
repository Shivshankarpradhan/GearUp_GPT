import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Response:", data);

      if (!res.ok) {
        setError(data.message || "Login failed");
      } else {
        setMessage("Login successful!");

    
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

     
        navigate("/resume-builder");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Server connection failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-pink-700">
      <div className="bg-white text-gray-500 max-w-96 w-full mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_15px_0px] shadow-pink-500/30">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Welcome back
        </h2>

        <form onSubmit={handleLogin}>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border my-3 border-gray-500/30 outline-none rounded-full py-2.5 px-4"
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border mt-1 border-gray-500/30 outline-none rounded-full py-2.5 px-4"
            type="password"
            placeholder="Enter your password"
            required
          />

          <div className="text-right py-4">
            <a className="text-pink-600 underline" href="#">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full mb-3 bg-pink-600 hover:bg-pink-700 transition-all py-2.5 rounded-full text-white font-medium"
          >
            Log in
          </button>
        </form>

        {error && <p className="text-red-500 text-center mt-2">{error}</p>}
        {message && <p className="text-green-600 text-center mt-2">{message}</p>}

        <p className="text-center mt-4 text-gray-700">
          Don’t have an account?{" "}
          <a href="/signup" className="text-pink-600 underline">
            Signup
          </a>
        </p>

        <button
          type="button"
          className="w-full flex items-center gap-2 justify-center mt-5 bg-black py-2.5 rounded-full text-white font-medium hover:bg-gray-900 transition-all"
        >
          <img
            className="h-4 w-4"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/appleLogo.png"
            alt="appleLogo"
          />
          Log in with Apple
        </button>

        <button
          type="button"
          className="w-full flex items-center gap-2 justify-center my-3 bg-white border border-gray-500/30 py-2.5 rounded-full text-gray-800 font-medium hover:bg-gray-100 transition-all"
        >
          <img
            className="h-4 w-4"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleFavicon.png"
            alt="googleFavicon"
          />
          Log in with Google
        </button>
      </div>
    </div>
  );
}
