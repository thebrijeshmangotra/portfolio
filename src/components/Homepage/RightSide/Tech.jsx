import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const Tech = () => {
  const languages = [
    {
      percent: 4.5,
      title: "React JS",
      urls: "https://reactjs.org/",
    },
    {
      percent: 4.5,
      title: "Next js",
      urls: "https://nextjs.org/",
    },
    {
      percent: 4.5,
      title: "TypeScript",
      urls: "https://www.typescriptlang.org/",
    },
    {
      percent: 4.5,
      title: "Tailwind CSS",
      urls: "https://tailwindcss.com/",
    },
    {
      percent: 4.5,
      title: "Bootstrap",
      urls: "https://getbootstrap.com/",
    },
    {
      percent: 4.5,
      title: "Styled Component",
      urls: "https://styled-components.com/",
    },
    {
      percent: 4.5,
      title: "Ant Design",
      urls: "https://ant.design/",
    },
    {
      percent: 4.5,
      title: "Material UI / MUI",
      urls: "https://mui.com/",
    },
    {
      percent: 4.5,
      title: "Shadcn UI",
      urls: "https://ui.shadcn.com/",
    },
    {
      percent: 4.5,
      title: "Radix UI",
      urls: "https://radix-ui.com/",
    },
    {
      percent: 4.5,
      title: "Redux Toolkit",
      urls: "https://redux-toolkit.js.org/",
    },
    {
      percent: 4.5,
      title: "GraphQL",
      urls: "https://graphql.org/",
    },
    {
      percent: 4.5,
      title: "React Query",
      urls: "https://react-query.tanstack.com/",
    },
    {
      percent: 4.5,
      title: "PWA",
      urls: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps",
    },
    {
      percent: 4.5,
      title: "Git ( Version Control )",
      urls: "https://git-scm.com/",
    },
    {
      percent: 4.5,
      title: "Jest",
      urls: "https://jestjs.io/",
    },
    {
      percent: 4.5,
      title: "React Testing Library",
      urls: "https://testing-library.com/docs/react-testing-library/intro/",
    },
    {
      percent: 4.5,
      title: "Storybook",
      urls: "https://storybook.js.org/",
    },
    {
      percent: 4.5,
      title: "Node JS",
      urls: "https://nodejs.org/",
    },
    {
      percent: 4.5,
      title: "Express",
      urls: "https://expressjs.com/",
    },
    {
      percent: 4.5,
      title: "Shopify",
      urls: "https://www.shopify.com/",
    },
  ];

  return (
    <div>
      <div className="uppercase text-lg font-semibold block lg:hidden mb-6">
        Technologies
      </div>
      <div
        className="flex flex-wrap gap-y-6 gap-x-4 items-center"
        id="tech-stack-section"
      >
        {languages.map((value, index) => {
          if (!!value.variant)
            return <hr className="h-6 w-0 border-r border border-muted/20" />;
          else
            return (
              <a key={`${value.title}-key-${index}`} href={value.urls} target="_blank" className="group">
                <Button
                  size="sm"
                  variant="skills"
                  key={`${value.title}-${index}`}
                >
                  {value.title}
                </Button>
              </a>
            );
        })}
      </div>
    </div>
  );
};

export default Tech;
