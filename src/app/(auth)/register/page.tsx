"use client";

import { useState } from "react";

type Role = "STUDENT" | "TEACHER";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<Role>("STUDENT");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setSuccess(
                "Account created successfully. Please check your email and click the verification link."
            );
            setSubmitted(true);
            setName("");
            setEmail("");
            setPassword("");
            setRole("STUDENT");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: "40px auto" }}>
            <h1>Create Account</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name</label>
                    <br />
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={submitted || loading}
                    />
                </div>

                <div>
                    <label>Email</label>
                    <br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={submitted || loading}
                    />
                </div>

                <div>
                    <label>Password</label>
                    <br />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={submitted || loading}
                    />
                </div>

                <div>
                    <label>Role</label>
                    <br />
                    <label>
                        <input
                            type="radio"
                            name="role"
                            value="STUDENT"
                            checked={role === "STUDENT"}
                            onChange={() => setRole("STUDENT")}
                            disabled={submitted || loading}
                        />
                        Student
                    </label>

                    <label style={{ marginLeft: 10 }}>
                        <input
                            type="radio"
                            name="role"
                            value="TEACHER"
                            checked={role === "TEACHER"}
                            onChange={() => setRole("TEACHER")}
                            disabled={submitted || loading}
                        />
                        Teacher
                    </label>
                </div>

                <div style={{ marginTop: 20 }}>
                    <button type="submit" disabled={loading || submitted}>
                        {loading ? "Creating..." : "Create Account"}
                    </button>
                </div>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
        </div>
    );
}