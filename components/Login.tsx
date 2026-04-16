'use client'
import Input from "@/elements/Input";
import SocialLogin from "@/app/auth/components/SocialLogin";
import Link from "next/link";
import Logo from '@/assets/logo.png'
import Image from 'next/image';
import { useRecoilState } from "recoil";
import { alertAtom } from "@/recoil/atom";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { ChangeEvent, useEffect, useState } from "react";
import Spinner from "./spinner/spinner";
import { Icon } from "@iconify/react";


export default function LoginForm() {
  const [form, setForm] = useState({
    username: '',
    password: '',
  })
  const [alertModal, setAlertModal] = useRecoilState(alertAtom);
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useMutation({
    mutationFn: async () => {
      const fd = new FormData();
      fd.append("username", form?.username);
      fd.append("password", form?.password);
      fd.append("reqType", 'login');
      return await authService.login(fd);
    },
    onSuccess: (data) => {
      setAlertModal({ type: 'success', message: data.message, show: true });
      localStorage.setItem('token', data.token);
      setTimeout(() => { window.location.href = "/overview"; }, 2000);
    },
    onError: (error: any) => {
      setAlertModal({ type: 'error', message: error.response.data.message, show: true });
    }
  })

  const handleChange = (e: { target: { name: string, value: string } }) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.password && form.username) {
      loginMutation.mutate();
    } else {
      setAlertModal({ type: 'error', message: 'Please enter username and password', show: true });
    }
  }




  return (
    <div className="w-full mx-auto max-w-175 h-screen flex flex-col justify-center relative">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-16">
        <Image
          src={Logo}
          alt="logo"
          width={32}
          height={32}
        />
        <h1 className="text-xl font-semibold">
          JobPilot</h1>
      </div>

      <h2 className="text-2xl font-semibold mb-2">
        Log In to JobPilot
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        Don't have an account?{" "}
        <Link href={'/auth/signup'} className="underline cursor-pointer">Sign Up</Link>
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          placeholder="Username or Email Address"
          type="text"
          name="username"
          onChange={handleChange}
        />
        {/* Password  */}
        <div>
          <div className="relative w-full flex items-center">
            <Input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              onChange={handleChange}
            />
            {showPassword &&
              <span onClick={() => setShowPassword(!showPassword)} className="absolute right-4 cursor-pointer">
                <Icon icon="simple-line-icons:eye" width="16" height="16" color="gray" />
              </span>
            }
            {!showPassword &&
              <span className="absolute right-4 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                <Icon icon="tabler:eye-off" width="16" height="16" color="gray" />
              </span>
            }
          </div>
          <div className="text-right mt-1">
            <span className="text-sm text-gray-500 underline cursor-pointer">
              Forget your password
            </span>
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2 rounded-full text-white bg-(--primary) cursor-pointer">
          {loginMutation.isPending ? <Spinner fill="white" /> : 'Log In'}
        </button>
      </form>

      <SocialLogin type="login" />
    </div>
  );
}