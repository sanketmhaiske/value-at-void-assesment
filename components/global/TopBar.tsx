import Logo from '@/assets/logo.png'
import Image from 'next/image';
import Link from 'next/link';

export default function TopBar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-(--border) sticky top-0 z-10">
      <Link
        href={'/'}
        className="flex items-center gap-2">
        <Image
          src={Logo}
          alt="logo"
          width={32}
          height={32}
        />
        <span className="font-semibold text-lg">

          JobPilot
        </span>
      </Link>

      <div className="flex items-center gap-4">
        <Link
          href={'/post-a-job'}
          className="px-5 py-2 border border-indigo-500 text-indigo-600 rounded-full">
          Post a Job
        </Link>
        <div className="w-10 h-10 bg-pink-500 rounded-full" />
      </div>
    </div>
  );
}