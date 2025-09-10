import { useSession } from "next-auth/react";
import React, { FC } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PendingRequestsModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const PendingRequests: FC<PendingRequestsModalProps> = ({ open, setOpen }) => {
  const { data: session, status } = useSession();

  const pendingRequestsMock = [
    { id: 1, name: "Player 2", avatar: "" },
    { id: 2, name: "Player 3", avatar: "" },
    { id: 3, name: "Player 4", avatar: "" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pending Friend Requests</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          <Button>Accept All</Button>
          <Button>Deny All</Button>
        </div>
        <div className="flex flex-col gap-2">
          {pendingRequestsMock.map((request) => (
            <div className="flex gap-4 items-center" key={request.id}>
              <div>
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </div>
              <p>{request.name}</p>
              <div id="actions" className="flex gap-2">
                <div className="cursor-pointer p-1 rounded-md border hover:text-emerald-500 hover:border-emerald-500">
                  <Check />
                </div>
                <div className="cursor-pointer p-1 rounded-md border hover:text-rose-500 hover:border-rose-500">
                  <X />
                </div>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PendingRequests;
