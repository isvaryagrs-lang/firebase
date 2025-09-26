"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { type ItemPost } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "./ui/scroll-area";

const formSchema = z.object({
  type: z.enum(["Lost", "Found"], { required_error: "Please select a post type." }),
  studentName: z.string().min(2, "Name must be at least 2 characters."),
  department: z.string().min(2, "Department is required."),
  year: z.string().min(2, "Year is required."),
  rollNumber: z.string().min(5, "A valid roll number is required."),
  itemName: z.string().min(2, "Item name is required."),
  itemDescription: z.string().min(10, "Description must be at least 10 characters."),
  location: z.string().min(2, "Location is required."),
  imagePlaceholderId: z.string({ required_error: "Please select an image." }),
  phone: z.string().regex(/^\d{10}$/, "Please enter a valid 10-digit phone number."),
  email: z.string().email("Please enter a valid email address."),
});

interface PostItemFormProps {
  onFormSubmit: (item: ItemPost) => void;
}

export function PostItemForm({ onFormSubmit }: PostItemFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: "Lost",
      studentName: "",
      department: "",
      year: "",
      rollNumber: "",
      itemName: "",
      itemDescription: "",
      location: "",
      imagePlaceholderId: "",
      phone: "",
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const selectedImage = PlaceHolderImages.find(p => p.id === values.imagePlaceholderId);
    
    const newItem: ItemPost = {
      id: `LNF-${Date.now()}`,
      type: values.type,
      status: "Active",
      student: {
        name: values.studentName,
        department: values.department,
        year: values.year,
        rollNumber: values.rollNumber,
      },
      item: {
        name: values.itemName,
        description: values.itemDescription,
        location: values.location,
        date: new Date().toISOString(),
        imageUrl: selectedImage?.imageUrl || '',
        imageHint: selectedImage?.imageHint || '',
      },
      contact: {
        phone: values.phone,
        email: values.email,
      },
    };
    onFormSubmit(newItem);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <ScrollArea className="h-[60vh] pr-6">
        <div className="space-y-8">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>What are you reporting?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Lost" />
                    </FormControl>
                    <FormLabel className="font-normal">A Lost Item</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Found" />
                    </FormControl>
                    <FormLabel className="font-normal">A Found Item</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="space-y-4 p-4 border rounded-lg">
          <h3 className="font-medium text-lg">Your Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="studentName" render={({ field }) => (
                  <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="e.g. Rahul Sharma" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="rollNumber" render={({ field }) => (
                  <FormItem><FormLabel>Roll Number</FormLabel><FormControl><Input placeholder="e.g. CS2025-045" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="department" render={({ field }) => (
                  <FormItem><FormLabel>Department</FormLabel><FormControl><Input placeholder="e.g. Computer Science" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="year" render={({ field }) => (
                  <FormItem><FormLabel>Year</FormLabel><FormControl><Input placeholder="e.g. 3rd Year" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
          </div>
        </div>

        <div className="space-y-4 p-4 border rounded-lg">
          <h3 className="font-medium text-lg">Item Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField control={form.control} name="itemName" render={({ field }) => (
                <FormItem className="md:col-span-2"><FormLabel>Item Name</FormLabel><FormControl><Input placeholder="e.g. College ID Card" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="itemDescription" render={({ field }) => (
                <FormItem className="md:col-span-2"><FormLabel>Item Description</FormLabel><FormControl><Textarea placeholder="Provide details like color, brand, and any identifying marks." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="location" render={({ field }) => (
                <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="e.g. Main Canteen" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="imagePlaceholderId" render={({ field }) => (
              <FormItem><FormLabel>Image</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a representative image" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PlaceHolderImages.map(img => (
                      <SelectItem key={img.id} value={img.id}>{img.description}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}/>
          </div>
        </div>

        <div className="space-y-4 p-4 border rounded-lg">
          <h3 className="font-medium text-lg">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="e.g. rahul.sharma@example.com" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="e.g. 9876543210" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
        </div>
        </div>
        </ScrollArea>
        <Button type="submit" className="w-full">Submit Post</Button>
      </form>
    </Form>
  );
}
