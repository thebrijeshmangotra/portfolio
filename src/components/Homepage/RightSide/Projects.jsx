"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  IconBrandGoogleDrive,
  IconCornerUpRight,
  IconDownload,
  IconExclamationCircle,
  IconFileDownload,
  IconPencilCode,
  IconStarFilled,
} from "@tabler/icons-react";
import { projectArray } from "@/utils/projects";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Projects = () => (
  <div>
    <div className="uppercase text-lg font-semibold block lg:hidden mb-10">
      Projects
    </div>
    <div className="flex flex-col gap-4" id="projects-section">
      {projectArray.map((value) => (
        <div
          key={value.id}
          className="flex flex-col md:flex-row w-full gap-6 items-start group hover:bg-muted/5 px-6 py-4 rounded-md transition-all cursor-default relative"
        >
          <div className="w-24 flex items-center gap-4 text-muted cursor-default mt-2 border border-muted/20 rounded-lg">
            <Image
              src={value.logo}
              alt={`${value.title}-logo`}
              width={1000}
              height={1000}
            />
          </div>
          <div className="flex flex-col gap-2 w-full">
            <div>
              <div className="flex flex-col gap-3 items-start">
                <div className="font-serif text-3xl font-semibold">
                  {value.title}
                  <span className="text-sm text-muted pl-4">
                    {value.subTitle}
                  </span>
                </div>
                <div className="text-sm text-muted ">
                  {value.shortDescription}
                </div>
                <div className="flex flex-wrap gap-2">
                  {value.techStack.map((value, index) => (
                    <Button
                      variant="skills"
                      key={`${value}-key-${index}`}
                      size="sm"
                    >
                      {value}
                    </Button>
                  ))}
                </div>
              </div>
              {value.url ? (
                <a
                  href={value.url}
                  className="absolute right-2 top-2"
                  target="_blank"
                >
                  <Button variant="ghost" className="px-2 text-sm">
                    <IconCornerUpRight />
                  </Button>
                </a>
              ) : null}
            </div>
            <div className="text-muted/60">{value.stack}</div>
            {!!value.achievements ? (
              <div className="flex flex-col gap-4 mt-2 p-4 bg-blue-700/20 dark:bg-blue-400/10 rounded-xl">
                <div className="flex gap-2 text-md items-center text-blue-700 dark:text-blue-400">
                  <IconStarFilled className="w-3 h-3" />
                  Achievements
                </div>
                <ul className="list-outside flex flex-col gap-2 pl-4">
                  {value.achievements.map((achievementsItem, index) => (
                    <li
                      key={`${achievementsItem}-${index}`}
                      className="list-disc list text-blue-700/70 dark:text-blue-400 text-sm"
                    >
                      {achievementsItem}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {!!value.responsibilities ? (
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <div className="flex gap-1 text-md items-center">
                      <IconPencilCode className="w-5 h-5" />
                      Responsibilities
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-outside flex flex-col gap-2 pl-4">
                      {value.responsibilities.map(
                        (responsibilityItem, index) => (
                          <li
                            key={`${responsibilityItem}-${index}`}
                            className="list-disc list text-muted text-sm"
                          >
                            {responsibilityItem}
                          </li>
                        )
                      )}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : null}
          </div>
        </div>
      ))}
      <div className="w-full bg-muted/10 p-6 rounded-lg text-sm text-muted flex flex-col gap-4">
        <div className="flex gap-6">
          <IconExclamationCircle className="w-7 h-7" />
          <div className="w-full">
            If you would like to explore additional projects I&apos;ve worked
            on, please feel free to download my resume PDF, which
            comprehensively showcases a portfolio of my completed projects.
          </div>
        </div>
        <div className="w-full flex justify-end">
          <a href="https://docs.google.com/document/d/1CeBU0gYy0BKBhadeD_1G0f1X8ksZOFP0-18cTI61nJY/edit?usp=sharing">
            <Button variant="default" className="flex items-center gap-2">
              <IconBrandGoogleDrive />
              Download PDF
            </Button>
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default Projects;
