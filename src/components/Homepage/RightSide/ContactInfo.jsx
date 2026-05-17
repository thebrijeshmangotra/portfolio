import React from "react";
import { Button } from "@/components/ui/button";
import { forwordToEmailAction } from "@/utils/clientSide/actions";
import {
  IconArrowUpRight,
  IconDeviceMobile,
  IconMail,
} from "@tabler/icons-react";

const ContactInfo = ({ hideTitle }) => {
  return (
    <div>
      {hideTitle ? null : (
        <div className="uppercase text-lg font-semibold mb-10">
          Contact Info
        </div>
      )}
      <div className="grid w-6/12 gap-2 items-start">
        <Button className="bg-transparent flex items-center justify-start gap-4 text-muted/80 dark:text-muted mt-2 hover:bg-muted/5 px-4 py-6 rounded-md transition-all cursor-pointer group">
          <IconDeviceMobile />
          <span>+91 - 77104 39705</span>
        </Button>
        <Button
          onClick={forwordToEmailAction}
          className="bg-transparent flex items-center justify-between gap-4 text-muted/80 dark:text-muted mt-2 hover:bg-muted/5 px-4 py-6 rounded-md transition-all cursor-pointer group"
        >
          <div className="flex gap-4">
            <IconMail />
            <span>bmangotra5@gmail.com</span>
          </div>
          <IconArrowUpRight className="opacity-0 group-hover:opacity-100 transition-all" />
        </Button>
      </div>
    </div>
  );
};

export default ContactInfo;
