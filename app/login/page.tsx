"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

function LoginPage() {

const [email, setEmail] = useState("");
const [password, setpassword] = useState("");
const Router = useRouter();

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await signIn("credentials", {
        email,
        password,
        redirect: false,
    }).then((callback) => {
        if (callback?.error) {
            console.log("Login error:", callback.error);
        }
        if (callback?.ok && !callback?.error) {
            console.log("Login successful");
            Router.push("/profile");
        }
    });
}
  return (
   <div>
   <h1> LoginPage</h1>
   <form onSubmit={handleSubmit}>
    <input
     type="email"
     placeholder="Email"
     value={email}
     onChange={(e) => setEmail(e.target.value)}
    />
    <input
     type="password"
     placeholder="Password"
     value={password}
     onChange={(e) => setpassword(e.target.value)}
    />
    <button type="submit">Login</button>
   </form>
   <div>
    Don't have an account?
    <button onClick={() => Router.push("/register")}>Go to Register</button>
    </div>
  </div>
  );
}

export default LoginPage;