import { Icon } from "@iconify/react";

export default function SocialLogin({ type }: any) {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-4 my-4">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-sm text-gray-400">OR</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      <div className="flex gap-4">
        <button className="w-full py-2 border border-(--border) rounded-full flex items-center gap-2 justify-center">
          <Icon icon="logos:facebook" width="20" height="20" /> 
          Log in with Facebook
        </button>
        <button className="w-full py-2 border border-(--border) rounded-full flex items-center gap-2 justify-center">
          <Icon icon="material-icon-theme:google" width="20" height="20" />
          Log in with  Google
        </button>
      </div>
    </div>
  );
}