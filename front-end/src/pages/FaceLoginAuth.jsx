import React, { useState } from "react";
import { useApi } from "../context/api.context";

const FaceLoginAuth = () => {
  const { loginUser, registerUser } = useApi();
  const [isLogin, setIsLogin] = useState(true);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        await loginUser({
          email: formData.email,
          password: formData.password
        });
        setSuccess("Login successful!");
        
        setTimeout(() => {
          window.location.href = "/dashboard"; 
        }, 1000);

      } else {
        if (formData.password !== formData.confirmPassword) {
          setError("Passwords do not match!");
          setLoading(false);
          return;
        }
        await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role || "User"
        });
        setSuccess("Account created successfully! Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message || "An error occurred during authentication.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-950 border border-purple-300/20 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {isLogin ? "Hotel System Login" : "Hotel System Register"}
          </h2>
          <p className="text-xs text-purple-300 mt-1">
            {isLogin ? "Please sign in to your account" : "Create a new account"}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/50 border border-red-500/50 text-red-300 text-xs rounded-xl text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-950/50 border border-green-500/50 text-green-300 text-xs rounded-xl text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-purple-300 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder=""
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-zinc-900 border border-purple-300/30 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-300"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              required
              placeholder=""
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-purple-300/30 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-300"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              placeholder=""
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-purple-300/30 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-300"
            />
          </div>

          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-medium text-purple-300 mb-1">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  placeholder=""
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full bg-zinc-900 border border-purple-300/30 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-purple-300 mb-1">Role</label>
                <input
                  type="text"
                  name="role"
                  placeholder=""
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-zinc-900 border border-purple-300/30 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-300"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-300 hover:bg-purple-400 text-black font-semibold py-2.5 rounded-xl text-sm transition-all shadow-md shadow-purple-300/20 mt-2"
          >
            {loading ? "Please wait..." : (isLogin ? "Login" : "Sign Up")}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-xs text-gray-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setSuccess("");
              }}
              className="text-purple-300 font-medium hover:underline ml-1"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FaceLoginAuth;