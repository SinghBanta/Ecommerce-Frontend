
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../assets/logo-original-Photoroom.png";
import { ToastContainer, toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    
if (!response.ok) {
  toast.error(data.message || 'Invalid email or password');
  return;
}

localStorage.setItem('token', data.token);
window.dispatchEvent(new Event('authChange'));

toast.success(data.message);
navigate('/');

  } catch (error) {
    console.error('Login Error:', error);
    toast.error(error.message || 'Something went wrong');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fffaf6] px-4 font-dm">

      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-lg shadow-orange-100 border border-gray-100">

        {/* Heading */}
        <div className="text-center mb-8">

          <Link to="/" className="flex items-center w-full justify-center text-2xl font-bold text-black">
            <img
              src={logo}
              alt="ShopConsole Logo"
              className="w-[180px] h-auto object-contain"
            />
          </Link>

          <p className="text-sm text-gray-500 mt-2">
            Login to your account to continue shopping.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 outline-none text-sm focus:border-[#F56900] focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 pr-16 rounded-lg border border-gray-200 bg-gray-50 outline-none text-sm focus:border-[#F56900] focus:ring-2 focus:ring-orange-100 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#F56900]"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F56900] hover:bg-[#df5c00] text-white font-semibold py-3 rounded-lg transition duration-300 disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login →'}
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-[#F56900] font-bold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Login;
