import React from "react";
import EmailToggler from "./Internals/EmailToggler";
import ThemeToggler from "./Internals/ThemeToggler";
import { Button } from "@/components/ui/button";
import PingAnimation from "@/components/ui/PingAnimation";
import { forwordToEmailAction } from "@/utils/clientSide/actions";

const Navbar = () => {
  return (
    <div className="w-full px-4 md:px-12 xl:px-32 h-[64px] flex justify-between items-center">
      <EmailToggler />
      <div className="flex items-center gap-4 relative">
        <Button
          onClick={forwordToEmailAction}
          variant="outline"
          className="absolute md:relative top-[140%] right-0 gap-2 z-50"
        >
          <PingAnimation />
          Open to Work
        </Button>
        <ThemeToggler />
      </div>
    </div>
  );
};

export default Navbar;
