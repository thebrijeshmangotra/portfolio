"use client";

import React from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  IconArrowElbowRight,
  IconCornerUpRight,
  IconGlobe,
} from "@tabler/icons-react";

const HoverCardCustom = ({
  thumbURL,
  thumb,
  title,
  description,
  date,
  url,
  avatarBGColor,
  className,
  children,
}) => {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" className={`px-0 ${className}`}>
          {children}
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex flex-col justify-between gap-4">
          <div className="flex justify-between">
            <div className="flex gap-2 items-center">
              <Avatar className={avatarBGColor}>
                <AvatarImage src={thumbURL} />
                <AvatarFallback>{thumb}</AvatarFallback>
              </Avatar>
              <h4 className="text-sm font-semibold">{title}</h4>
            </div>
            <a href={url} target="_blank">
              <Button variant="ghost" className="px-2">
                <IconCornerUpRight />
              </Button>
            </a>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted">{description}</p>
            <div className="flex items-center pt-2 text-xs text-muted-foreground">
              {date}
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};

export default HoverCardCustom;
