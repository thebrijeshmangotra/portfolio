import React from "react";
import HoverCardCustom from "@/components/Homepage/internals/HoverCard";

const Bio = () => (
  <div className="flex flex-col gap-4 cursor-default" id="about-section">
    <div className="uppercase text-lg font-semibold block lg:hidden">About</div>
    <div className="leading-9 text-muted">
      I&apos;m a Front End Developer with{" "}
      <span className="text-foreground">4+ Years</span> of industrial
      experience,{" "}
      <span className="text-foreground">
        Started my carieer as Product Designer and Shifted my self to Fulltime
        Front End Developer,
      </span>{" "}
      Specialised in crafting responsive web interfaces,
    </div>
    <div className="leading-9 text-muted">
      I&apos;ve had the wild joy of building digital masterpieces for an{" "}
      <HoverCardCustom
        className="text-primary"
        thumb="NG"
        url="https://nugeninfo.com/assets/img/logo.svg"
        title="Nugen I.T. Services"
        description="Web development company has been developing web applications for the custom business requirements of all our esteemed clients"
        date="Joined April 2018"
      >
        I.T. Company,
      </HoverCardCustom>{" "}
      jamming with the innovation rockstars at a Start-Up, bringing design dreams to life for several clients, and taming the
      colossal coding challenges of a major corporations like{" "}
      <HoverCardCustom
        thumb="C"
        avatarBGColor="bg-[rgb(235, 113, 0)]"
        url="https://www.chegg.com/"
        title="Chegg"
        description="Chegg website provides homework help and textbook rentals to students."
      >
        Chegg ,
      </HoverCardCustom>{" "}
      <HoverCardCustom
        thumb="M"
        url="https://mintable.com/"
        thumbURL="https://mintable.com/static/media/mintable-logo-new.e2bd394114ffcecad16c.png"
        title="Mintable.app"
        description="Mintable.app is a marketplace for non-fungible tokens (NFTs), which are unique digital items and collectibles stored on the blockchain."
      >
        Mintable ,
      </HoverCardCustom>{" "}
      It&apos;s been a rollercoaster of pixels, passion, and a lot of{" "}
      <span>coffee! ☕️</span>
    </div>
  </div>
);

export default Bio;
