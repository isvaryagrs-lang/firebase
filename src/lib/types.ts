export type ItemPost = {
  id: string;
  type: "Lost" | "Found";
  student: {
    name: string;
    department: string;
    year: string;
    rollNumber: string;
  };
  item: {
    name: string;
    description: string;
    location: string;
    date: string; // ISO date string
    imageUrl: string;
    imageHint: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  status: "Active" | "Resolved";
};
