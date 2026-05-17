import React from "react";
import { format } from "date-fns";

const Experience = () => {
  const expArray = [
    {
      id: "exp-1",
      from: `2020, 4`,
      to: "2024, 1",
      position: "Sr. Front End Engineer",
      company: "Nugen",
      stack: "Sr. Front End Developer",
    },
    {
      id: "exp-2",
      from: `2019, 1`,
      to: "2020, 4",
      position: "Front End Engineer",
      company: "AdFolks LLC",
      stack: "Contractual",
    },
  ];
  return (
    <div>
      <div className="uppercase text-lg font-semibold block lg:hidden mb-4">
        Experience
      </div>
      <div className="flex flex-col gap-4" id="experience-section">
        {expArray.map((value) => (
          <div
            key={value.id}
            className="grid md:grid-cols-6 w-full gap-4 md:gap-12 items-start group hover:bg-muted/5 px-6 py-4 rounded-md transition-all cursor-pointer"
          >
            <div className="col-span-2 flex justify-center items-center gap-4 text-muted/80 dark:text-muted cursor-default mt-2">
              <span className="w-full">
                {format(new Date(value.from), "MMM/yyy")}
              </span>
              {value.to ? (
                <hr className="w-8 border-b border-muted/80 dark:border-muted" />
              ) : null}
              <span className="w-full">
                {value.to === "Present"
                  ? value.to
                  : format(new Date(value.to), "MMM/yyy")}
              </span>
            </div>
            <div className="col-span-4 flex flex-col gap-2 w-full">
              <div className="flex justify-between">
                <div className="flex gap-3 items-center">
                  {value.position}
                  <div className="h-[6px] w-[6px] bg-foreground rounded-full" />
                  {value.company}
                </div>
              </div>
              <div className="text-muted/60">{value.stack}</div>
              <div className="leading-6 text-sm text-muted">
                {value.responsibility}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
