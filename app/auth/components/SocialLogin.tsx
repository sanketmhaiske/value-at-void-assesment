
'use client'
import { Icon } from "@iconify/react";
import { useRecoilState } from "recoil";
import { alertAtom } from "@/recoil/atom";
import { authService } from "@/services/auth.service";
import { useEffect } from "react";
import Script from "next/script";

export type GoogleCredentialResponse = {
  credential: string;
};

declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (parent: HTMLElement, options: object) => void;
          prompt: () => void;
        };
      };
    }
  }
}

export default function SocialLogin({ type }: any) {
  const [alertModal, setAlertModal] = useRecoilState(alertAtom);

  // Google Auth Panel 
  useEffect(() => {
    window.google?.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string,
      callback: handleCredentialResponse,
    });

    window.google?.accounts.id.renderButton(
      document.getElementById('googleBtn') as HTMLElement,
      { theme: 'outline', size: 'large', text: 'continue_with' }
    );
  }, [])



  async function handleCredentialResponse(response: GoogleCredentialResponse) {
    const accessToken = response.credential;
    const res = await authService.validateGoogleUser(accessToken);
    if (res.success) {
      localStorage.setItem('token', res.result);
      window.location.reload();
    } else {
      setAlertModal({
        show: true,
        type: 'Error',
        message: 'Something went wrong. Please try again!',
      })
    }
  }

  const handleNotImplemented = () => {
    setAlertModal({
      show: true,
      type: 'Error',
      message: 'This feature is not implemented',
    })
  }

  return (
    <div className="mt-6">
      <div className="flex items-center gap-4 my-4">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-sm text-gray-400">OR</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      <div className="flex gap-4">
        <button onClick={handleNotImplemented} className="w-full py-2 border border-(--border) rounded-full flex items-center gap-2 justify-center">
          <Icon icon="logos:facebook" width="20" height="20" />
          Log in with Facebook
        </button>
        <button onClick={handleNotImplemented} className="w-full py-2 border border-(--border) rounded-full flex items-center gap-2 justify-center">
          <Icon icon="material-icon-theme:google" width="20" height="20" />
          Log in with  Google
        </button>

      </div>
    </div>
  );
}