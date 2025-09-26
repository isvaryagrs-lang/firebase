"use client";

import Image from "next/image";
import { type ItemPost } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  User,
  University,
  Hash,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Tag,
  CheckCircle2,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ItemCardProps {
  item: ItemPost;
  onStatusChange: (itemId: string, newStatus: "Active" | "Resolved") => void;
}

const ItemCard = ({ item, onStatusChange }: ItemCardProps) => {
  const isLost = item.type === "Lost";
  const isActive = item.status === "Active";

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="grid md:grid-cols-3">
        <div className="md:col-span-1 bg-muted/50 flex items-center justify-center p-4">
          <Image
            src={item.item.imageUrl}
            alt={item.item.name}
            width={600}
            height={400}
            data-ai-hint={item.item.imageHint}
            className="rounded-md object-cover aspect-[3/2] shadow-md"
          />
        </div>
        <div className="md:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-start gap-4">
              <CardTitle className="text-xl lg:text-2xl font-headline">
                {item.item.name}
              </CardTitle>
              <div className="flex-shrink-0 flex gap-2">
                <Badge variant={isLost ? "destructive" : "secondary"} className="capitalize">
                  {item.type}
                </Badge>
                <Badge variant={isActive ? "outline" : "default"} className="bg-green-600 text-white">
                  {item.status}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">{item.item.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <InfoItem icon={MapPin} label="Location" value={item.item.location} />
              <InfoItem icon={CalendarDays} label="Date Reported" value={new Date(item.item.date).toLocaleDateString()} />
            </div>

            <Separator />
            
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2 text-foreground/80"><Tag className="w-4 h-4 text-primary" />Posted by</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <InfoItem icon={User} label="Name" value={item.student.name} />
                <InfoItem icon={University} label="Department" value={`${item.student.department} (${item.student.year})`} />
                <InfoItem icon={Hash} label="Roll No." value={item.student.rollNumber} />
              </div>
            </div>
            
            <Separator />

            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2 text-foreground/80"><Phone className="w-4 h-4 text-primary" />Contact Details</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <InfoItem icon={Mail} label="Email" value={item.contact.email} isLink={`mailto:${item.contact.email}`} />
                <InfoItem icon={Phone} label="Phone" value={item.contact.phone} isLink={`tel:${item.contact.phone}`} />
              </div>
            </div>

          </CardContent>
          <CardFooter>
            {isActive && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onStatusChange(item.id, "Resolved")}
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Mark as Resolved
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Click this if the item has been returned/found.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </CardFooter>
        </div>
      </div>
    </Card>
  );
};

const InfoItem = ({ icon: Icon, label, value, isLink }: { icon: React.ElementType, label: string, value: string, isLink?: string }) => (
    <div className="flex items-start gap-2">
      <Icon className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
      <div className="flex flex-col">
        <span className="font-medium text-foreground">{label}</span>
        {isLink ? (
          <a href={isLink} className="text-primary hover:underline underline-offset-2 break-all">
            {value}
          </a>
        ) : (
          <span className="text-muted-foreground break-all">{value}</span>
        )}
      </div>
    </div>
  );

export default ItemCard;
