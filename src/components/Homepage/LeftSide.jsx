"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IconBrandGitlab, IconDeviceMobile } from "@tabler/icons-react";
import ContactInfo from "./RightSide/ContactInfo";
import { motion, useScroll, useTransform } from "framer-motion";

const LeftSide = () => {
  return (
    <div className="flex flex-col justify-between h-full w-full pb-[64px]">
      <div className="flex flex-col gap-6 w-full">
        <div>
          <div className="h-fit w-fit rounded-full overflow-hidden">
            <Image
              alt="profile-picture"
              src="https://gitlab.com/uploads/-/system/user/avatar/4633365/avatar.png"
              width={100}
              height={100}
            />
          </div>
          <h2 className="text-[52px] font-serif font-bold">Brijesh</h2>
          <p className="w-full  leading-7">
            Front End Developer & Product Designer
          </p>
        </div>
        <hr className="border-b-2" />
        <p className="w-full pr-6 text-[22px] leading-7 font-serif italic text-muted">
          I build exceptional and accessible digital experiences for the web.
        </p>
        <ContactInfo hideTitle />
      </div>
      <div className="hidden fixed bottom-[3%] lg:flex flex-col gap-4 w-[15%]">
        <Button className="text-start justify-start" variant="secondary">
          About
        </Button>
        <Button className="text-start justify-start" variant="secondary">
          Technologies
        </Button>
        <Button className="text-start justify-start" variant="secondary">
          Experience
        </Button>
        <Button className="text-start justify-start" variant="secondary">
          Projects
        </Button>
        <div className="flex gap-2 items-center">
          <Button className="text-start justify-start" variant="secondary">
            <IconBrandGitlab />
          </Button>
          <Button className="text-start justify-start" variant="secondary">
            <IconDeviceMobile />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
