export type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  imageUrl: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "mayank-manohar",
    name: "MAYANK MANOHAR",
    role: "Event Organizer",
    department: "CSE CORE",
    imageUrl: "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796812472/MAYANK_assqkv.jpg",
  },
  {
    id: "sujoy-garai",
    name: "SUJOY GARAI",
    role: "Event Organizer",
    department: "CSE CORE",
    imageUrl:
      "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796810315/SUJOYGARAI._oqlutt.jpg",
  },
  {
    id: "rahul-pal",
    name: "Bot User",
    role: "Web Developer",
    department: "AI/ML",
    imageUrl: "",
  },
  {
    id: "rahul-pal2",
    name: "Bot User",
    role: "Web Developer",
    department: "AI/ML",
    imageUrl: "",
  },
];
