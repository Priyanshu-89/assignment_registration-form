import React, { useState } from "react";
import { useForm } from "react-hook-form";

export default function RegisterForm() {
  const [imagePreview, setImagePreview] = useState(null);
    const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm({ mode: "onChange" });

  const password = watch("password");

  const onSubmit = (data) => {
    setSubmittedData(data); 
    // console.log(data);
    alert("Registration Successful!");
    reset();
    setImagePreview(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const getPasswordStrength = (pass) => {
    if (!pass) return "";
    if (pass.length < 6) return "Weak";
    if (pass.length < 10) return "Medium";
    return "Strong";
  };

  return (
  <div className="bg-linear-to-br from-gray-700 via-gray-800 to-gray-900">
    <div className="flex justify-center items-center min-h-screen ">
      <form
        onSubmit={handleSubmit(onSubmit)}
className="backdrop-blur-2xl bg-white/10 border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md space-y-4 text-white"
      >
        <h2 className="text-2xl font-bold text-center">Registration Form</h2>

        {/* Name */}
        <div>
          <label className="block font-medium">Name</label>
          <input
            type="text"
            {...register("name", { required: true, minLength: 2 })}
            className="w-full p-2 border rounded-md outline-none"
            placeholder="Enter your name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">
              Name must be at least 2 characters
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            {...register("email", {
              required: true,
              pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            })}
            className="w-full p-2 border rounded-md outline-none"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">
              Enter a valid email address
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block font-medium">Password</label>
          <input
            type="password"
            {...register("password", { required: true, minLength: 8 })}
            className="w-full p-2 border rounded-md outline-none"
            placeholder="Enter your password"
            autoComplete="off"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">
              Password must be at least 8 characters
            </p>
          )}
          <p
            className={`text-sm mt-1 ${
              getPasswordStrength(password) === "Strong"
                ? "text-green-600"
                : getPasswordStrength(password) === "Medium"
                ? "text-yellow-600"
                : "text-red-500"
            }`}
          >
             {getPasswordStrength(password)}
          </p>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block font-medium">Confirm Password</label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: true,
              validate: (value) => value === password || "Passwords do not match",
            })}
            className="w-full p-2 border rounded-md outline-none"
            placeholder="Confirm your password"
            autoComplete="off"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Profile Picture */}
        <div>
          <label className="block font-medium">Profile Picture</label>
          <input
            type="file"
            accept="image/*"
            {...register("profilePicture")}
            onChange={handleImageChange}
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-20 h-20 mt-2 rounded-full object-cover"
            />
          )}
        </div>

       

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isValid}
          className={`w-full p-2 text-white rounded-md transition ${
            isValid
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Register
        </button>
      </form>
     
    </div>

{submittedData && (
  <div className="mt-10 bg-gray-100 p-6 rounded-2xl shadow-lg w-full max-w-2xl animate-fadeIn mx-auto">
    <h3 className="text-2xl font-semibold text-center mb-6 text-green-600">
      Registration Successful!
    </h3>

    <table className="w-full border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 px-4 py-2 text-left text-gray-600">Name</th>
          <th className="border border-gray-300 px-4 py-2 text-left text-gray-600">Email</th>
          <th className="border border-gray-300 px-4 py-2 text-left text-gray-600">Password</th>
        </tr>
      </thead>

      <tbody>
        <tr className="hover:bg-gray-50">
          <td className="border border-gray-300 px-4 py-2">{submittedData.name}</td>
          <td className="border border-gray-300 px-4 py-2">{submittedData.email}</td>
          <td className="border border-gray-300 px-4 py-2">
            {"***" + submittedData.password.slice(-4)}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
)}


  </div>
 
    
  );
}
