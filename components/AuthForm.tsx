"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { EyeIcon, EyeOff } from "lucide-react";

type formtype = "sign-up" | "sign-in";

const formSchema = (formtype: formtype) => {
  return z.object({
    username:
      formtype === "sign-up"
        ? z
            .string()
            .min(3, "Username must be atleast 3 characters long!")
            .regex(
              /^[a-zA-Z0-9._]+$/,
              "Username can only contain letters, numbers, periods and underscores!"
            )
            .toLowerCase()
        : z.string().optional(),
    email: z.email("Please enter a valid email address!"),
    password: z
      .string()
      .min(8, "Password must contain atleast 8 characters!")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
        "Password must contain one uppercase, one lowercase, one number and one special character!"
      ),
  });
};

const AuthForm = ({ type }: { type: formtype }) => {
  const [errorMessage, setErrorMessage] = useState("");
  const [recheckPassword, setRecheckPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [hidden, setHidden] = useState(false);

  const authForm = formSchema(type);
  const form = useForm<z.infer<typeof authForm>>({
    resolver: zodResolver(authForm),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const submitHandler = async (values: z.infer<typeof authForm>) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const data = {
        username: values.username,
        email: values.email,
        password: values.password,
      };
      const post = await axios.post(`/api/${type}`, data);
      if (!post) {
        throw new Error("Error occured while signing up!");
      }
    } catch (error: any) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="min-h-screen w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(submitHandler)} className="flex flex-col justify-center items-center space-y-6 min-h-screen">
            {type === "sign-up" && (
              <>
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <div className="">
                        <FormLabel className="">
                          Username
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your username"
                            {...field}
                            className=""
                          />
                        </FormControl>
                      </div>
                      <FormMessage className="text-red-500 text-[14px] leading-[20px] ml-4" />
                    </FormItem>
                  )}
                />
              </>
            )}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <div className="">
                    <FormLabel className="">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your email"
                        {...field}
                        className=""
                      />
                    </FormControl>
                  </div>
                  <FormMessage className="text-red-500 text-[14px] leading-[20px] ml-4" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex flex-col justify-center">
                    <FormLabel className="">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          type={hidden ? "password" : "text"}
                          placeholder="Enter your password"
                          {...field}
                          className="" />
                        <span onClick={() => setHidden(!hidden)}>
                          {hidden ? (
                            <EyeIcon color="gray" className="cursor-pointer" />
                          ) : (
                            <EyeOff color="gray" className="cursor-pointer" />
                          )}
                        </span>
                      </div>
                    </FormControl>
                  </div>
                  <FormMessage className="text-red-500 text-[14px] leading-[20px] ml-4" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className=""
              disabled={loading}
            >
              {type === "sign-in" ? "Login" : "Create account"}
              {loading && (
                <Image
                  src={"/assets/icons/loader.svg"}
                  alt="loader"
                  width={24}
                  height={24}
                  className="ml-2 animate-spin"
                />
              )}
            </Button>
            {errorMessage && (
              <p className="">
                *{errorMessage}
              </p>
            )}
            <div className="">
              <p className="text-gray-700">
                {type == "sign-in"
                  ? "Don't have an account?"
                  : "Already have an account?"}
              </p>
              <Link
                href={type === "sign-in" ? "/sign-up" : "/sign-in"}
                className="ml-1 font-medium text-blue-500"
              >
                {type === "sign-in" ? "Sign Up" : "Sign In"}
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
};

export default AuthForm;
