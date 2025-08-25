"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'


function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setpassword] = useState("");
    const [confirmPassword, setconfirmPassword] = useState("");
    const route = useRouter();


    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match");
            return;
        }

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (res.ok) {
                throw new Error(data.error || "Registration failed");
            }

            console.log(data);
            route.push("/login");

        }catch (erroe) {
            console.error(erroe);
        }
    };
    return (
        <div>
            <h1>RegisterPage</h1>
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
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setconfirmPassword(e.target.value)}
                    />
                <button type="submit">Register</button>
            </form>
            <div>
                <p>
                    Already have an account? <a href="/login">Login</a>
                </p>
                    </div>
        </div>
    );
      
}
export default RegisterPage;
