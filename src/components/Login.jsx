"use client";
import React, { useState } from "react";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { X } from "lucide-react";
import LoginImage from "@/assets/Login.jpg";
import AuthForm from "@/components/AuthForm";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import OTP from "./Otp";

export default function LoginDialog({ open, onOpenChange }) {
  const navigate = useNavigate();
  const [step, setStep] = useState("auth"); // "auth" | "otp" | "success"
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(false);

const handleSignUp = async (data) => {
  if (data.password !== data.confirm_password) {
    toast.error("Passwords do not match!");
    return;
  }

  setLoading(true);

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/api/users/register`,
      {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone_number: data.phone_number || null,
        password: data.password,
      }
    );

    // لو وصّل هنا → معناها: 200 SUCCESS
    toast.success("Registration successful! Please verify your email.");

    setUserEmail(data.email);
    setStep("otp");
  } catch (error) {
    console.log("SIGNUP ERROR:", error);

    // 400 → مستخدم موجود بس مش متفعل
    if (error.response && error.response.status === 400) {
      toast.warning("Account exists but not verified. Please enter OTP.");
      setUserEmail(data.email);
      setStep("otp"); // 🔥 مهم!
    } else {
      toast.error(
        error.response?.data?.message || "Registration failed. Please try again."
      );
    }
  } finally {
    setLoading(false);
  }
};

const handleLogin = async (data) => {
  setLoading(true);
  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/api/users/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      }
    );

    const result = await res.json();

    if (res.ok) {

      // ❗ هنا التعديل المهم
      const token = result.user.token;
      const user = result; // لأنه بيرجع كل حاجة مجمعة

      // 🟩 خزّن البيانات
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Welcome back! Logged in successfully 🎉");

      onOpenChange(false);

      // 🔥 Navigating based on role
      if (user.role === "admin") navigate("/admin-dashboard");
      else navigate("/");
    } else {
      toast.error(result.message || "Invalid credentials");
    }
  } catch (error) {
    console.error("Login error:", error);
    toast.error("Login failed. Please try again.");
  } finally {
    setLoading(false);
  }
};


const handleVerificationSuccess = (result) => {

  const token = result.user.token;
  const user = result;

  toast.success("Account verified! Welcome aboard 🎉");

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  onOpenChange(false);

  if (user.role === "admin") navigate("/admin-dashboard");
  else navigate("/");
};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[717px] h-auto p-0 overflow-hidden rounded-2xl">
        <DialogClose asChild>
          <button className="absolute top-3 right-3 text-primary bg-white rounded-full p-1 z-50 hover:bg-gray-100 transition-all">
            <X size={20} />
          </button>
        </DialogClose>

        <div
          className="relative bg-cover bg-center h-[500px]"
          style={{ backgroundImage: `url(${LoginImage})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
          
          <div className="relative z-10 flex justify-center items-center h-full px-8">
            {/* ========== AUTH STEP ========== */}
            {step === "auth" && (
              <Tabs defaultValue="login" className="w-[80%] text-center m-auto">
                <TabsList className="grid grid-cols-2 gap-4 bg-primary backdrop-blur-sm rounded-lg p-2 w-full h-[50px] mx-auto mb-6">
                  <TabsTrigger
                    value="login"
                    className="data-[state=active]:bg-white data-[state=active]:text-primary text-white font-semibold rounded-md text-lg transition-all duration-300 flex items-center justify-center h-full hover:bg-white/90"
                  >
                    Log In
                  </TabsTrigger>
                  <TabsTrigger
                    value="signup"
                    className="data-[state=active]:bg-white data-[state=active]:text-primary text-white font-semibold rounded-md text-lg transition-all duration-300 flex items-center justify-center h-full hover:bg-white/90"
                  >
                    Sign Up
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <AuthForm type="login" onSubmit={handleLogin} loading={loading} />
                </TabsContent>

                <TabsContent value="signup">
                  <AuthForm type="signup" onSubmit={handleSignUp} loading={loading} />
                </TabsContent>
              </Tabs>
            )}

            {/* ========== OTP STEP ========== */}
            {step === "otp" && (
              <OTP email={userEmail} onSuccess={handleVerificationSuccess} />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}