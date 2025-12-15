import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

export default function OTP({ email, onSuccess }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      // Auto-focus next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    // Backspace للرجوع للـ input اللي قبله
    if (e.key === "Backspace" && !code[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = code.join("");
    if (otpCode.length !== 6) {
      toast.error("Please enter the complete 6-digit code");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/verify`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, code: otpCode }),
        }
      );

      const result = await res.json();

      if (res.ok) {
        // 🎯 هنا بييجي الـ token من الـ verify
        const { token, user } = result;
        
        toast.success("Email verified successfully! 🎉");
        
        // ✅ نبعت الـ token والـ user للـ parent
        onSuccess?.({ token, user });
      } else {
        toast.error(result.message || "Invalid verification code");
        // مسح الكود ورجوع للأول
        setCode(["", "", "", "", "", ""]);
        document.getElementById("otp-0")?.focus();
      }
    } catch (error) {
      console.error("Verify error:", error);
      toast.error("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/resend`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const result = await res.json();

      if (res.ok) {
        toast.success("Verification code resent! Check your email 📧");
        setCode(["", "", "", "", "", ""]);
        document.getElementById("otp-0")?.focus();
      } else {
        toast.error(result.message || "Failed to resend code");
      }
    } catch (error) {
      console.error("Resend error:", error);
      toast.error("Failed to resend code. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="w-full text-center text-white">
      <h2 className="text-2xl font-bold mb-2">Confirm Verification Code</h2>
      <p className="mb-6 text-sm opacity-90">
        Code has been sent to <span className="font-semibold">{email}</span>
      </p>

      <div className="flex justify-center gap-3 mb-6">
        {code.map((c, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            maxLength={1}
            value={c}
            onChange={(e) => handleChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className="w-12 h-12 text-center text-black text-xl font-bold rounded-md bg-white focus:ring-2 focus:ring-primary outline-none transition-all"
          />
        ))}
      </div>

      <Button
        onClick={handleVerify}
        disabled={loading || code.join("").length !== 6}
        className="bg-transparent border-2 border-primary w-[60%] text-white hover:bg-primary transition-all mb-4"
      >
        {loading ? "Verifying..." : "Verify Code"}
      </Button>

      <p className="text-sm opacity-90">
        Didn't receive the code?{" "}
        <span
          onClick={resending ? null : handleResend}
          className={`text-primary font-semibold cursor-pointer hover:underline ${
            resending ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {resending ? "Resending..." : "Resend Code"}
        </span>
      </p>
    </div>
  );
}
