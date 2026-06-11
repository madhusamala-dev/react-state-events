import type { FormEvent } from "react";
function Register() {
  /*
Form Handle code

*/
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    alert("Form submitted!");
    const formData = new FormData(event.currentTarget);
    console.log("Form Data:", Object.fromEntries(formData.entries()));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-2">
          Customer Registration
        </h1>

        <p className="text-gray-500 text-center mb-6">Create your account</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name */}

          <div>
            <label htmlFor="name" className="block mb-2 font-medium">
              Customer Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}

          <div>
            <label htmlFor="email" className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}

          <div>
            <label htmlFor="phone" className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="text"
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}

          <div>
            <label htmlFor="password" className="block mb-2 font-medium">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Confirm Password */}

          <div>
            <label htmlFor="confirmPassword" className="block mb-2 font-medium">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Register Button */}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
