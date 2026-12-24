import { Building2, Headphones, Landmark, Layers } from "lucide-react";

export const navigation = [
  ["#home", "Home"],
  ["#about", "About Us"],
  ["#major-services", "Our Major Services"],
  ["#services", "Services"],
  ["#contact", "Contact"],
] as const;

export const processSteps = [
  ["01", "Contact the Team", "Share the service you are enquiring about."],
  ["02", "Discuss Your Request", "Explain the details and documents you have available."],
  ["03", "Review Next Steps", "Discuss the relevant requirements for your service."],
  ["04", "Coordinate Support", "Proceed with the service support agreed for your request."],
] as const;

export const trustItems = [
  { title: "Visa Services", text: "Enquire about visa and related typing services.", icon: Building2 },
  { title: "Government Entity Services", text: "Discuss support connected to listed Abu Dhabi government entities.", icon: Landmark },
  { title: "Document Services", text: "Typing, document clearing and legal translation enquiries.", icon: Headphones },
  { title: "Supporting Services", text: "Business setup, PRO, HR, tax, travel and digital marketing services.", icon: Layers },
] as const;

export const benefits = [
  ["01", "Established in 2023", "Paper Work for Typing Service was established in 2023."],
  ["02", "Abu Dhabi Office", "The office is located in Musaffah, Abu Dhabi."],
  ["03", "Multiple Service Categories", "Enquiries cover typing, visa, setup, translation and supporting services."],
  ["04", "Direct Contact Options", "Reach the team by mobile, WhatsApp, office telephone or email."],
] as const;
