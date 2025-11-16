import { useAuth } from "@/auth/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const {login} = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState(""); 
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === "admin" && password === "123456") {
            login("ini_token");
            navigate("/post")
        }else{
            setErrorMsg("username atau password salah")
        }

    }

    return(
<div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
  {/* Card Container (ganti <div> lo) */}
  <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-xl shadow-2xl dark:bg-gray-800">
    <form onSubmit={handleLogin} className="space-y-6">
      
      {/* Header Form */}
      <h1 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white">
        Welcome Back!
      </h1>
      
      {/* Field Username */}
      <div className="grid gap-2">
        <Label htmlFor="username" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Username
        </Label>
        <Input
          id="username"
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          // Asumsi Input component lo udah punya styling sendiri (border, padding, focus)
        />
      </div>
      
      {/* Field Password */}
      <div className="grid gap-2">
        <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      
      {/* Error Message */}
      {errorMsg && (
        <p className="text-sm text-red-500 font-semibold text-center">
          {errorMsg}
        </p>
      )}
      
      {/* Button Login */}
      <Button 
        type="submit" 
        className="w-full py-2 text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
      >
        Login
      </Button>
      
      {/* Opsional: Link Forgot Password (sebagai contoh styling link) */}
      <div className="text-center">
        <a href="#" className="text-sm text-blue-600 hover:text-blue-500 hover:underline transition-colors duration-200">
          Forgot Password?
        </a>
      </div>
    </form>
  </div>
</div>
    )
}
