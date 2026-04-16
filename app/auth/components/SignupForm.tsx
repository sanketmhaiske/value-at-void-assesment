import Input from "@/elements/Input";
import SocialLogin from "./SocialLogin";
import Logo from '@/assets/logo.png'
import Image from 'next/image';
import { useMutation } from "@tanstack/react-query";
import { ChangeEvent, useState } from "react";
import { authService } from "@/services/auth.service";
import Link from "next/link";
import { useRecoilState } from "recoil";
import { alertAtom } from "@/recoil/atom";
import Spinner from "@/components/spinner/spinner";


export default function SignupForm() {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
  })
  const [confirmPassword, setConfirmPassword] = useState('');
  const [alertModal, setAlertModal] = useRecoilState(alertAtom);

  const signupMutation = useMutation({
    mutationFn: async () => {
      const fd = new FormData();
      fd.append("fullName", form?.fullName);
      fd.append("username", form?.username);
      fd.append("email", form?.email);
      fd.append("password", form?.password);
      fd.append("reqType", 'signup');
      return await authService.signUp(fd);
    },
    onSuccess: (data) => {
      setAlertModal({ type: 'success', message: 'Signup Success', show: true });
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
    if (form.password && confirmPassword && form.password === confirmPassword) {
      signupMutation.mutate();
    } else {
      setAlertModal({ type: 'error', message: 'Passwords do not match', show: true });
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
        <h1 className="text-xl font-semibold">JobPilot</h1>
      </div>

      <h2 className="text-2xl font-semibold mb-2">
        Welcome to JobPilot
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        Already have an account?{" "}
        <Link href={'/'} className="underline cursor-pointer">Log in</Link>
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex gap-4">
          <Input
            placeholder="Full Name"
            type="text"
            name="fullName"
            onChange={handleChange}
          />
          <Input
            type="text"
            placeholder="Username"
            name="username"
            onChange={handleChange}
          />
        </div>

        <Input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <Input
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <p className="text-xs text-gray-500">
          By creating an account, you agree to the Terms of use and Privacy Policy.
        </p>

        <button
          type="submit"
          className="w-full py-2 rounded-full text-white bg-(--primary)">
          {signupMutation.isPending ? <Spinner fill="white" /> : 'Sign Up'}
        </button>
      </form>

      <SocialLogin />
    </div>
  );
}