import Image from "next/image";
import sideImage from '@/assets/Image.png'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-[2fr_1.2fr] w-full h-screen">
      {/* Left */}
      <div className="w-full h-screen flex flex-col justify-center relative">
        {children}
      </div>

      {/* Right Image */}
      <figure className="relative w-full h-screen">
        <Image
          src={sideImage}
          alt="sideImage"
          fill
        />
      </figure>
    </section>
  );
}