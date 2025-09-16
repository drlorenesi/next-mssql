"use client";
import { toast } from "sonner";

import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Ventas por Canal</h2>
        <ModeToggle />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis soluta
          voluptate magnam tempore dolorum explicabo esse aut. Nostrum culpa
          reiciendis ipsum repudiandae asperiores beatae obcaecati! Illo
          inventore delectus hic consectetur?
        </p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugiat
          tenetur est eligendi, et ab voluptate unde dolorum perspiciatis.
          Doloribus dolor autem similique delectus alias! Accusantium, sit! Unde
          id laboriosam iure!
        </p>
      </div>
      <div className="grid w-full max-w-xl items-start gap-4">
        <Alert>
          <CheckCircle2Icon />
          <AlertTitle>Success! Your changes have been saved</AlertTitle>
          <AlertDescription>
            This is an alert with icon, title and description.
          </AlertDescription>
        </Alert>
        <Alert>
          <PopcornIcon />
          <AlertTitle>
            This Alert has a title and an icon. No description.
          </AlertTitle>
        </Alert>
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>Unable to process your payment.</AlertTitle>
          <AlertDescription>
            <p>Please verify your billing information and try again.</p>
            <ul className="list-inside list-disc text-sm">
              <li>Check your card details</li>
              <li>Ensure sufficient funds</li>
              <li>Verify billing address</li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Event has been created", {
            description: "Sunday, December 03, 2023 at 9:00 AM",
          })
        }
      >
        Show Toast
      </Button>
    </div>
  );
}
