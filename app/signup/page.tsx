import { signup } from "@/actions/auth";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        action={signup}
        className="w-full max-w-md border rounded-xl p-8 shadow-lg"
      >
        <h1 className="text-4xl font-bold text-center mb-8">
          Register Now
        </h1>

        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-6"
          required
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
        >
          Sign Up
        </button>

        <p className="text-center mt-6 text-gray-400">
          Create your Food Ordering account 
        </p>
      </form>
    </div>
  );
}