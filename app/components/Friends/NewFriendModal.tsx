import React, { FC } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from 'antd';
import { Button } from '@/components/ui/button';

interface NewFriendModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const NewFriendModal:FC<NewFriendModalProps> = ({open, setOpen}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add new Friend</DialogTitle>
        </DialogHeader>
        <div>
            <Input placeholder="Friend Code" />
        </div>
        <div>
            <Button className="flex w-fit">Send Friend Request</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default NewFriendModal