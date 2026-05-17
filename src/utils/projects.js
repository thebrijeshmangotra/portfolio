import MintableLogo from "public/assets/images/mintable-logo.png";
import GuideToIceland from "public/assets/images/guide-to-iceland.png";
import Chegg from "public/assets/images/chegg.png";
import PrivateProject from "public/assets/images/private-project.png";
import ICKLogo from "public/assets/images/ick.png";
import BLogog from "public/assets/images/personal-portfolio.png";

export const projectArray = [
  {
    id: "project-0",
    logo: BLogog,
    title: "Brijesh's Portfolio",
    shortDescription:
      "It's My Personal Portfolio which contains my all work history and experiences",
    techStack: ["Next JS", "Tailwind CSS", "Shadcn/UI", "Framer Motion"],
  },
  {
    id: "project-1",
    logo: MintableLogo,
    title: "Mintable.app",
    shortDescription:
      "Mintable is a next-generation non-fungible token (NFT) marketplace.",
    techStack: [
      "React JS",
      "TypeScript",
      "Tailwind CSS",
      "React Query - Rest API",
      "Stripe Payment",
    ],
    responsibilities: [
      "Orchestrated seamless collaboration with the Backend team, aligning client needs with front-end development.",
      "Spearheaded the creation of comprehensive documentation and guidelines, streamlining team onboarding.",
      "Engineered features tailored for diverse screen sizes, ensuring a uniformly stellar user experience.",
      "Enforced exacting graphic standards and brand uniformity across the website.",
      "Pioneered the implementation of user-friendly features for NFT project creation and updates.",
    ],
    achievements: [
      "Integrated Web3 api with the portal to handle all the transaction which are happing on there blockchain network & amplifying the platform's financial capabilities.",
      "Successfully integrated Stripe payment, amplifying the platform's financial capabilities.",
      "Integrated React Query for more robust architecture to handle user query faster response time.",
    ],
    url: "https://mintable.app/",
  },
  {
    id: "project-4",
    logo: ICKLogo,
    title: "India Car Kharido",
    subTitle: "~ Web App",
    shortDescription:
      "Web application for Car dealers who can deal on an online platform and clients can best deal from it.",
    techStack: [
      "NextJs",
      "Tailwind CSS",
      "Redux Toolkit",
      "Axios - Rest API",
      "Node js",
    ],
    responsibilities: [
      "Headed the Frontend team, collaborating with Backend developers for enhanced user experience.",
      "Utilized analytical tools to gauge website performance, including speed and load time.",
      "Actively gathered feedback from front-end Developers, addressing issues promptly.",
      "Crafted comprehensive documentation and guidelines for team members.",
    ],
    url: "https://www.indiacarkharido.com/",
  },
  {
    id: "project-5",
    logo: ICKLogo,
    title: "India Car Kharido",
    subTitle: "~ Admin Panel",
    shortDescription:
      "Web application for Car dealers who can deal on an online platform and clients can best deal from it.",
    techStack: [
      "NextJs",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Query - Rest API",
      "Node js",
    ],
    responsibilities: [
      "Headed the Frontend team, collaborating with Backend developers for enhanced user experience.",
      "Utilized analytical tools to gauge website performance, including speed and load time.",
      "Actively gathered feedback from front-end Developers, addressing issues promptly.",
      "Crafted comprehensive documentation and guidelines for team members.",
    ],
    achievements: [
      "Fully removed all the redux toolkit use out of the panel so and make the whole panel dependenet on the query catch",
      "Integrated React Query for more robust architecture to handle user query faster response time.",
      "Achieved a 40% boost in user engagement through the strategic integration of streamlined UI features.",
    ],
    url: "https://www.dev-ick-admin.vercel.app",
  },
  {
    id: "project-2",
    logo: Chegg,
    title: "Chegg",
    shortDescription:
      "Chegg, Inc. is an American education technology company that provides online educational services for students.",
    techStack: [
      "NextJs",
      "TypeScript",
      "Redux Toolkit",
      "Apollo ~ GraphQL",
      "Jest",
      "Styled Component",
      "React Testing Library",
      "Storybook",
    ],
    responsibilities: [
      "Crafted visually appealing websites, placing a strong emphasis on friendly user interface design.",
      "Applied analytical tools to gauge website performance, focusing on speed and load time.",
      "Balanced project timelines, ensuring efficiency without compromising on quality.",
      "Stayed at the forefront of emerging technologies, incorporating relevant advancements.",
    ],
    url: "https://guidetoiceland.is/",
  },
  {
    id: "project-6",
    logo: GuideToIceland,
    title: "Guide to Iceland",
    shortDescription:
      "Guide to Iceland is a popular travel website and online platform for Iceland tourism.",
    techStack: [
      "NextJs",
      "TypeScript",
      "Redux Toolkit",
      "Apollo",
      "Jest",
      "Styled Component",
      "React Testing Library",
      "Storybook",
    ],
    responsibilities: [
      "Orchestrated adherence to UI design guidelines, fashioning a visually captivating interface.",
      "Collaborated with the front-end team, actively seeking and implementing feedback to resolve issues.",
      "Executed the creation of responsive web pages, enriching the overall user experience.",
      "Conducted meticulous testing, ensuring a seamless end-user experience.",
      "Conducted in-depth discussions with stakeholders, surpassing project expectations.",
    ],
    url: "https://guidetoiceland.is/",
  },
  {
    id: "project-3",
    logo: PrivateProject,
    title: "Private Project",
    shortDescription:
      "This project was related to a real estate company based in Abu Dhabi, United Arab Emirates",
    techStack: ["Angular", "Scss", "Jasmine"],
    responsibilities: [
      "Orchestrated adherence to UI design guidelines, fashioning a visually captivating interface.",
      "Collaborated with the front-end team, actively seeking and implementing feedback to resolve issues.",
      "Executed the creation of responsive web pages, enriching the overall user experience.",
      "Conducted meticulous testing, ensuring a seamless end-user experience.",
      "Conducted in-depth discussions with stakeholders, surpassing project expectations.",
    ],
  },
];
