"use client";

import { useState } from "react";
import { type ItemPost } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AppLogo } from "@/components/icons";
import { PostItemForm } from "@/components/post-item-form";
import { FilePlus2 } from "lucide-react";

interface AppHeaderProps {
  onPostItem: (item: ItemPost) => void;
}

const AppHeader = ({ onPostItem }: AppHeaderProps) => {
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleFormSubmit = (item: ItemPost) => {
    onPostItem(item);
    setDialogOpen(false);
  };

  return (
    <header className="bg-card border-b sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <AppLogo className="h-7 w-7 text-primary" />
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              CampusConnect <span className="text-primary/90">Lost & Found</span>
            </h1>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <FilePlus2 className="mr-2 h-4 w-4" />
                Post New Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
              <DialogHeader>
                <DialogTitle>Report a Lost or Found Item</DialogTitle>
              </DialogHeader>
              <PostItemForm onFormSubmit={handleFormSubmit} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
