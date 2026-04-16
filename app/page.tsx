import Image from "next/image";
import LoginForm from "@/components/Login";
import sideImage from '@/assets/Image.png'

export default function Home() {
  return (
    <section className="grid grid-cols-[2fr_1.2fr] w-full h-screen">
      <div className="flex justify-center items-center">
        <LoginForm />
      </div>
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
