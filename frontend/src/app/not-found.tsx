import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen relative">
      <div className="inset-0 absolute overflow-hidden bg-muted-foreground">
        <div className="absolute top-0 bottom-0 bg-background w-px left-1/5 after:absolute after:top-0 after:left-[-0.5px] after:h-40 after:w-0.5 after:-translate-y-40 after:bg-[#f38804] after:animate-[drop_3s_linear_infinite]"></div>
        <div className="absolute top-0 bottom-0 bg-background w-px left-2/5 after:absolute after:top-0 after:left-[-0.5px] after:h-40 after:w-0.5 after:-translate-y-40 after:bg-[#f38804] after:animate-[drop_4s_linear_infinite]"></div>
        <div className="absolute top-0 bottom-0 bg-background w-px left-3/5 after:absolute after:top-0 after:left-[-0.5px] after:h-40 after:w-0.5 after:-translate-y-40 after:bg-[#f38804] after:animate-[drop_2s_linear_infinite]"></div>
        <div className="absolute top-0 bottom-0 bg-background w-px left-4/5 after:absolute after:top-0 after:left-[-0.5px] after:h-40 after:w-0.5 after:-translate-y-40 after:bg-[#f38804] after:animate-[drop_4s_linear_infinite]"></div>
      </div>
    <div className="absolute left-1/2 top-1/2 -translate-1/2  max-w-130 w-full flex flex-col gap-3 justify-center items-center text-center">
      <h1 className="text-[190px] text-foreground text-shadow-[4px_4px_0_#f38804] font-mono">404</h1>

      <h2 className="uppercase text-4xl font-bold font-heading text-shadow-[2px_2px_0_#fff]">page not found</h2>
      <p className="text-background">The page you are looking for might have been removed had its name changed or is temporarily unavailable.</p>
      <Link href={"/"} className="text-primary text-lg underline font-bold">
        Back to Home
      </Link>
    </div>
    </div>
  );
}
