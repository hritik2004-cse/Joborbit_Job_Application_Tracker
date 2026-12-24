import Image from "next/image";
import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center justify-center gap-1">
      <Image
        src="/icon.svg"
        height={100}
        width={100}
        alt="logo"
        loading="eager"
        className="h-10 md:h-12 w-auto"
      />
      <h1 className="text-background font-black text-xl md:text-2xl">JOBORBIT</h1>
    </Link>
  );
};

export default Logo;
