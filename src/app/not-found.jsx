import { Button } from "@/components/ui/button";
import { IconHome, IconSmartHome } from "@tabler/icons-react";
import Link from "next/link";

export default async function NotFound() {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex divide-x-2">
          <h2 className="text-4xl px-4">404</h2>
          <h2 className="text-4xl px-4">Not Found</h2>
        </div>
        <p>Could not find requested page</p>
        <Link href="/">
          <Button variant="default" className="gap-1 hover:scale-105">
            <IconSmartHome className="opacity-70" />
            Homepage
          </Button>
        </Link>
      </div>
    </div>
  );
}
