"use client"
import { useRouter } from "next/navigation";

import { IFoodReduced, IFood } from "@/types"

import { useEffect } from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import React from "react"

export default function Home() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [foods, setFoods] = React.useState<IFoodReduced[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  const fetchFoods = async () => {
    try {
      const response = await fetch("/api/foods/all");
      const data = await response.json();
      const foodsReduced: IFoodReduced[] = data.map((food: IFood) => ({
        value: food.name.toLowerCase().replace(/ /g, "-"),
        label: food.name,
      }));
      setFoods(foodsReduced);
    } catch (error) {
      console.error("Error fetching foods:", error);
    }
  }

  React.useEffect(() => {
    const initialize = async () => {
      await fetchFoods();
      setIsLoading(false);
    }
    initialize();
  }, [])

  useEffect(() => {
    if (value.length > 0) {
      router.push(`/food/${value}`);
    }
  }, [router, value])

  return (
    <>
      {!isLoading ? (
        <div className="min-h-screen text-white flex-col flex items-center justify-center p-6">
          <h1 className="text-5xl font-extrabold mb-4"> Welcome to<span className="title_colored"> NutrSpark </span></h1>
          <p className="text-lg mb-8 text-center max-w-2xl">Discover the nutritional value of your favorite foods. Use the search below to get started.</p>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-[400px] justify-between"
              >
                {value
                  ? foods.find((food) => food.value === value)?.label
                  : "Select food..."}
                <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[400px] p-0">
              <Command>
                <CommandInput placeholder="Search food..." />
                <CommandList>
                  <CommandEmpty>No food found.</CommandEmpty>
                  {foods.map((food) => (
                    <CommandItem
                      key={food.value}
                      value={food.value}
                      onSelect={(currentValue) => {
                        setValue(currentValue === value ? "" : currentValue)
                        setOpen(false)
                      }}
                    >
                      <CheckIcon
                        className={cn(
                          "mr-2 h-4 w-4",
                          value === food.value ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {food.label}
                    </CommandItem>
                  ))}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      ) : (
        <div className="flex items-center justify-center h-screen">
          <p className="text-white text-2xl">Loading...</p>
        </div>
      )}
    </>
  );
}
