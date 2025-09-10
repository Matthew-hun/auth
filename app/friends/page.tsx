"use client";
import React, { useState } from "react";
import { useSidebar } from "../hooks/useSidebar";
import { useSession } from "next-auth/react";
import AppSidebar from "../components/menu/Sidebar";
import { Button } from "@/components/ui/button";
import NewFriendModal from "../components/Friends/NewFriendModal";
import PendingRequests from "../components/Friends/PendingRequests";

const Friends = () => {
  const { isOpen, setIsOpen } = useSidebar();
  const [newFriendModalOpen, setNewFriendModalOpen] = useState<boolean>(false);
  const [pendingRequestsModalOpen, setPendingRequestsModalOpen] = useState<boolean>(false);

  const { data: session, status } = useSession();

  if (!session) {
    return <div>Login</div>;
  }
  return (
    <div className="w-screen h-screen flex">
      <AppSidebar open={isOpen} setOpen={setIsOpen} />
      <div className="flex flex-col flex-1 p-8">
        <div id="buttons" className="flex gap-4">
          <Button onClick={() => setNewFriendModalOpen(true)} className="flex w-fit">Add New Friend</Button>
          <Button className="flex w-fit">Get Friend Code</Button>
          <Button onClick={() => setPendingRequestsModalOpen(true)} className="flex w-fit">Pending Requests</Button>
        </div>
        <div>
          <NewFriendModal open={newFriendModalOpen} setOpen={setNewFriendModalOpen} />
          <PendingRequests open={pendingRequestsModalOpen} setOpen={setPendingRequestsModalOpen}/>
        </div>
      </div>
    </div>
  );
};

export default Friends;
