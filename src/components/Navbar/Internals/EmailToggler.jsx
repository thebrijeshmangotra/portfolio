"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import LinkArrow from "public/assets/svg/LinkArrow";

const EmailToggler = () => {
  const handleClick = () => {
    const emailAddress = "bmangotra5@gmail.com";
    const emailSubject = "Interested to hire me ?";
    const isiOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const mailtoLink = `mailto:${emailAddress}`;

    if (isiOS) {
      window.location.href = mailtoLink;
      window.open(mailtoLink, "_blank");
    } else {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${encodeURIComponent(
          emailSubject
        )}`,
        "_blank"
      );
    }
  };
  return (
    <Button
      variant="link"
      onClick={handleClick}
      className="gap-2 group text-foreground relative"
    >
      <div className="absolute text-primary left-0 group-hover:left-2 z-0 transition-all">
        <LinkArrow />
      </div>
      bmangotra5@gmail.com
    </Button>
  );
};

export default EmailToggler;
