import Link from "next/link";
import Image from "next/image";

const NotFound = () => {
  return (
    <main className="h-dvh w-full">
      <section className="h-full w-[95%] mx-auto flex flex-col items-center justify-center">
        <Image
          src="/not-found-404.svg"
          height={100}
          width={100}
          alt="404"
          loading="eager"
          className="w-auto h-50 md:h-60 lg:h-70 xl:h-60"
        />

        <p className="mt-4 lg:mt-6 text-base md:text-lg lg:text-3xl xl:text-xl text-foreground">
          The page you're looking for doesn't exist.
        </p>

        <Link
          href="/"
          className="bg-button hover:bg-button-hover text-foreground flex items-center justify-center md:max-w-50 lg:max-w-70 mt-6 rounded-lg px-5 py-3 lg:py-5 xl:py-3 w-full font-medium text-base lg:text-xl xl:text-base lg:font-semibold active:scale-95 transition-all duration-300"
        >
          Go Home
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
