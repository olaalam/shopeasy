"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Eye, Phone } from "lucide-react";

// ======================================
// Zod Schemas
// ======================================
const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z
    .string()
    .min(3, "Password must be at least 8 characters")
    // .regex(/[A-Z]/, "Must contain at least one uppercase letter (A-Z)")
    // .regex(/[a-z]/, "Must contain at least one lowercase letter (a-z)")
    // .regex(/[0-9]/, "Must contain at least one number (0-9)")
    // .regex(/[@$!%*?&]/, "Must contain at least one special character (@, $, !, %, *, ?, &)"),
});

const signupSchema = z
  .object({
    first_name: z.string().min(2, "First name is too short"),
    last_name: z.string().min(2, "Last name is too short"),
    email: z.string().email("Invalid email format"),
    phone_number: z.string().optional(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter (A-Z)")
      .regex(/[a-z]/, "Must contain at least one lowercase letter (a-z)")
      .regex(/[0-9]/, "Must contain at least one number (0-9)")
      .regex(/[@$!%*?&]/, "Must contain at least one special character (@, $, !, %, *, ?, &)"),
    confirm_password: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

// ======================================
// Component
// ======================================
const AuthForm = ({ type, onSubmit, loading }) => {
  const isLogin = type === "login";
  const schema = isLogin ? loginSchema : signupSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <div className="space-y-4">
      {isLogin ? (
        <>
          {/* Email */}
          <div className="relative">
            <Input
              type="email"
              placeholder="Email"
              className="bg-white/80 backdrop-blur-sm"
              {...register("email")}
            />
            <Mail className="absolute right-3 top-2 text-gray-500" size={18} />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <Input
              type="password"
              placeholder="Password"
              className="bg-white/80 backdrop-blur-sm mb-2"
              {...register("password")}
            />
            <Eye className="absolute right-3 top-2 text-gray-500" size={18} />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <Button
            onClick={handleSubmit((data) => onSubmit(data))}
            disabled={loading}
            className="w-full bg-transparent hover:bg-primary border-primary border-2 transition-all mt-4"
          >
            {loading ? "Logging in..." : "Log In"}
          </Button>
        </>
      ) : (
        <>
          {/* First + Last Name */}
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="First Name"
                className="bg-white/80 backdrop-blur-sm"
                {...register("first_name")}
              />
              {errors.first_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.first_name.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <Input
                type="text"
                placeholder="Last Name"
                className="bg-white/80 backdrop-blur-sm"
                {...register("last_name")}
              />
              {errors.last_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.last_name.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="relative">
            <Input
              type="email"
              placeholder="Email"
              className="bg-white/80 backdrop-blur-sm"
              {...register("email")}
            />
            <Mail className="absolute right-3 top-2 text-gray-500" size={18} />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="relative">
            <Input
              type="tel"
              placeholder="Phone Number (optional)"
              className="bg-white/80 backdrop-blur-sm"
              {...register("phone_number")}
            />
            <Phone className="absolute right-3 top-2 text-gray-500" size={18} />
          </div>

          {/* Password */}
          <div className="relative">
            <Input
              type="password"
              placeholder="Password"
              className="bg-white/80 backdrop-blur-sm"
              {...register("password")}
            />
            <Eye className="absolute right-3 top-2 text-gray-500" size={18} />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Input
              type="password"
              placeholder="Confirm Password"
              className="bg-white/80 backdrop-blur-sm"
              {...register("confirm_password")}
            />
            <Eye className="absolute right-3 top-2 text-gray-500" size={18} />
            {errors.confirm_password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirm_password.message}
              </p>
            )}
          </div>

          <Button
            onClick={handleSubmit((data) => onSubmit(data))}
            disabled={loading}
            className="w-full bg-transparent hover:bg-primary border-primary border-2 transition-all mt-4"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </Button>
        </>
      )}
    </div>
  );
};

export default AuthForm;