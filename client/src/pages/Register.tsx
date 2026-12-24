"use client";

import Link from "next/link";
import Image from "next/image";
import { MdEmail } from "react-icons/md";
import { FaUserTie } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Logo from "@/components/utility/Logo";
import Field from "@/components/utility/Field";
import Input from "@/components/utility/Input";
import Label from "@/components/utility/Label";
import Button from "@/components/utility/Button";
import { Checkbox } from "@/components/ui/checkbox";
import { RiLockPasswordFill } from "react-icons/ri";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { RegisterFormData } from "@/types/register.types";
import { ChangeEvent, SubmitEventHandler, useEffect, useState } from "react";
import api from "@/lib/axios.lib";

const Register = () => {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [checkingUsername, setCheckingUsername] = useState<boolean>(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(
    null,
  );
  const [FormData, setFormData] = useState<RegisterFormData>({
    userName: "",
    email: "",
    password: "",
  });

  // checking username availability
  useEffect(() => {
    const { userName } = FormData;
    if (!userName) {
      setUsernameAvailable(null);
    }

    const timer = setTimeout(async () => {
      try {
        setCheckingUsername(true);
        const response = await api.get("/auth/check-username", {
          params: {
            userName,
          },
        });
        setUsernameAvailable(response.data.available);
      } catch (error) {
        console.error("Username check failed:", error);
        setUsernameAvailable(null);
      } finally {
        setCheckingUsername(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [FormData.userName]);

  // form submit handler
  const formSubmitHandler: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    try {
    } catch (error) {}
  };

  // form change handler
  const formChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...FormData, [e.target.name]: e.target.value });
  };

  return (
    <main className="w-full h-dvh bg-button">
      <section className="h-full w-[95%] mx-auto flex items-center justify-center gap-6 lg:gap-15">
        <figure className="hidden md:block">
          <Image
            src="/auth.svg"
            height={100}
            width={100}
            alt=""
            loading="eager"
            className="w-auto h-70 lg:h-120"
          />
        </figure>
        <article className="bg-foreground rounded-xl shadow-xl w-full md:w-[60%] lg:w-[40%] flex flex-col h-auto p-6">
          <Logo />
          <h1 className="text-background/70 text-base text-center font-semibold">
            let's get you started with{" "}
            <b className="capitalize text-button">joborbit</b>
          </h1>
          <form
            className="flex flex-col gap-3 mt-4 md:mt-0"
            onSubmit={formSubmitHandler}
          >
            <Field>
              <Label htmlFor="userName">UserName:</Label>
              <Input
                type="text"
                id="userName"
                name="userName"
                Icon={FaUserTie}
                placeholder="jhon486785"
                value={FormData.userName}
                onChange={formChangeHandler}
              />
            </Field>
            <Field>
              <Label htmlFor="email">Email Address:</Label>
              <Input
                id="email"
                type="email"
                name="email"
                Icon={MdEmail}
                value={FormData.email}
                onChange={formChangeHandler}
                placeholder="jhon@example.com"
              />
            </Field>
            <Field>
              <Label htmlFor="password">Password:</Label>
              <div className="h-full w-full relative flex items-center justify-center">
                <Input
                  minLength={8}
                  id="password"
                  maxLength={40}
                  name="password"
                  placeholder="********"
                  Icon={RiLockPasswordFill}
                  value={FormData.password}
                  onChange={formChangeHandler}
                  type={showPassword ? "text" : "password"}
                />
                <button
                  className="absolute text-button active:text-button-hover text-xl right-3"
                  onClick={() => setShowPassword((perv) => !perv)}
                >
                  {showPassword ? <LuEye /> : <LuEyeClosed />}
                </button>
              </div>
            </Field>
            <div className="flex items-center justify-start gap-2">
              <Checkbox id="terms" name="terms" />{" "}
              <Label
                htmlFor="terms"
                className="flex items-center justify-start gap-1"
              >
                I accept all
                <Link
                  href="/terms"
                  className="text-button hover:text-button-hover hover:underline transition-all duration-300"
                >
                  terms
                </Link>
                and
                <Link
                  href="/privacy-policy"
                  className="text-button hover:text-button-hover hover:underline transition-all duration-300"
                >
                  privacy policy
                </Link>
              </Label>
            </div>
            <Button varient="primary" type="submit">
              create account
            </Button>
          </form>
          <span className="flex items-center justify-center gap-1 mt-3">
            <p className="text-background text-sm md:text-base font-medium">
              Already have an account?
            </p>
            <Link
              href="/login"
              className="text-button hover:text-button-hover hover:underline text-sm md:text-base font-semibold transition-all duration-300"
            >
              login
            </Link>
          </span>
        </article>
      </section>
    </main>
  );
};

export default Register;
