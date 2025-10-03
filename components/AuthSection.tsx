"use client";
import supabase from "@/lib/superbase";
import React, { ChangeEvent, useState } from "react";

// AuthSection.jsx
// A simple component with email and password fields and state management.

export default function AuthSection() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  const signUpUser = async () => {
    if (isSignUp) {
      const { data, error: SignUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          emailRedirectTo: "http://localhost:3000/Task",
        },
      });
      if (SignUpError) {
        console.log("Error in signing up", SignUpError);
        return;
      }

      if (data) {
        alert("check your email for verification");
        console.log(data);
      }
    } else {
      const { error: SignInError } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });
      if (SignInError) {
        console.log("Error in signing up", SignInError);
        return;
      }
    }
  };

  return (
    <div className="max-w-sm mx-auto p-6 border rounded-md">
      <h1 className="text-xl font-bold mb-4">
        {isSignUp ? "SignUp" : "SignIn"}
      </h1>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full border rounded-md px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full border rounded-md px-3 py-2"
        />
      </div>

      <button onClick={() => signUpUser()}>
        {isSignUp ? "SignUp" : "SignIn"}
      </button>

      <div>
        {!isSignUp ? (
          <button onClick={() => setIsSignUp(true)}>Swicth to signUp</button>
        ) : (
          <button onClick={() => setIsSignUp(false)}>Swicth to signIn</button>
        )}
      </div>
    </div>
  );
}
