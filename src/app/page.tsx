"use client";

import { useState, useMemo, type FC } from "react";
import { initialItems } from "@/lib/data";
import { type ItemPost } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import AppHeader from "@/components/header";
import ItemCard from "@/components/item-card";
import { NotifyMe } from "@/components/notify-me";

type FilterValue = "all" | "lost" | "found";

const HomePage: FC = () => {
  const [items, setItems] = useState<ItemPost[]>(initialItems);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        if (filter === "all") return true;
        return item.type.toLowerCase() === filter;
      })
      .filter((item) => {
        if (searchTerm.trim() === "") return true;
        const search = searchTerm.toLowerCase();
        return (
          item.item.name.toLowerCase().includes(search) ||
          item.item.description.toLowerCase().includes(search) ||
          item.item.location.toLowerCase().includes(search) ||
          item.student.name.toLowerCase().includes(search) ||
          item.student.department.toLowerCase().includes(search)
        );
      });
  }, [items, filter, searchTerm]);

  const handlePostItem = (newItem: ItemPost) => {
    setItems((prevItems) => [newItem, ...prevItems]);
  };

  const handleStatusChange = (itemId: string, newStatus: "Active" | "Resolved") => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, status: newStatus } : item
      )
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader onPostItem={handlePostItem} />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
            <div className="relative w-full md:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by keyword, name, location..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4">
              <Tabs
                value={filter}
                onValueChange={(value) => setFilter(value as FilterValue)}
              >
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="lost">Lost</TabsTrigger>
                  <TabsTrigger value="found">Found</TabsTrigger>
                </TabsList>
              </Tabs>
              <NotifyMe />
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid gap-6">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} onStatusChange={handleStatusChange} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold mb-2">No Items Found</h2>
              <p className="text-muted-foreground">
                Try adjusting your search or filter.
              </p>
            </div>
          )}
        </div>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} CampusConnect. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
