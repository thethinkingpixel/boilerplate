import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Boilerplate App</h1>
      <p className="text-xl mb-8">Ready for your new project</p>
      <div className="flex gap-4">
        <Link href="/auth/sign-in">
          <Button>Sign In</Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="outline">Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
