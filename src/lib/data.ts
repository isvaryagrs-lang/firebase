import { type ItemPost } from "./types";
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl || 'https://picsum.photos/seed/default/600/400',
    hint: img?.imageHint || 'item'
  };
};

export const initialItems: ItemPost[] = [
  {
    id: "LNF-2025-0001",
    type: "Lost",
    student: {
      name: "Rahul Sharma",
      department: "Computer Science",
      year: "3rd Year",
      rollNumber: "CS2025-045",
    },
    item: {
      name: "College ID Card",
      description: "Lost near canteen. Blue ID card holder with photo of me on it.",
      location: "Main Canteen",
      date: "2025-09-26",
      imageUrl: findImage('id-card').url,
      imageHint: findImage('id-card').hint,
    },
    contact: {
      phone: "9876543210",
      email: "rahul.sharma@example.com",
    },
    status: "Active",
  },
  {
    id: "LNF-2025-0002",
    type: "Found",
    student: {
      name: "Priya Singh",
      department: "Mechanical Engineering",
      year: "2nd Year",
      rollNumber: "ME2026-021",
    },
    item: {
      name: "Black Wireless Headphones",
      description: "Found a pair of Sony WH-1000XM4 headphones on a bench in the central park.",
      location: "Central Park",
      date: "2025-09-25",
      imageUrl: findImage('headphones').url,
      imageHint: findImage('headphones').hint,
    },
    contact: {
      phone: "8765432109",
      email: "priya.singh@example.com",
    },
    status: "Active",
  },
  {
    id: "LNF-2025-0003",
    type: "Lost",
    student: {
      name: "Amit Kumar",
      department: "Electrical Engineering",
      year: "4th Year",
      rollNumber: "EE2024-088",
    },
    item: {
      name: "Spiral Notebook",
      description: "Lost my physics notebook. It has a lot of important notes. Cover is red with a university logo sticker.",
      location: "Library, 3rd Floor",
      date: "2025-09-24",
      imageUrl: findImage('notebook').url,
      imageHint: findImage('notebook').hint,
    },
    contact: {
      phone: "7654321098",
      email: "amit.kumar@example.com",
    },
    status: "Active",
  },
  {
    id: "LNF-2025-0004",
    type: "Found",
    student: {
      name: "Anjali Gupta",
      department: "Civil Engineering",
      year: "1st Year",
      rollNumber: "CE2027-112",
    },
    item: {
      name: "Stainless Steel Water Bottle",
      description: "Found a Hydro Flask water bottle, 32 oz, olive green color. It has a few stickers on it.",
      location: "Gymnasium",
      date: "2025-09-26",
      imageUrl: findImage('water-bottle').url,
      imageHint: findImage('water-bottle').hint,
    },
    contact: {
      phone: "6543210987",
      email: "anjali.gupta@example.com",
    },
    status: "Resolved",
  },
    {
    id: "LNF-2025-0005",
    type: "Lost",
    student: {
      name: "Vikas Mehra",
      department: "Information Technology",
      year: "3rd Year",
      rollNumber: "IT2025-033",
    },
    item: {
      name: "Set of Keys",
      description: "Lost my apartment and bike keys. They are on a silver carabiner with a small Batman keychain.",
      location: "Parking Lot B",
      date: "2025-09-23",
      imageUrl: findImage('keys').url,
      imageHint: findImage('keys').hint,
    },
    contact: {
      phone: "5432109876",
      email: "vikas.mehra@example.com",
    },
    status: "Active",
  },
];
