import { Dispatch, SetStateAction, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandResponsiveDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
} from "@/components/ui/command";

interface DashboardCommandProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export const DashboardCommand = ({ open, setOpen }: DashboardCommandProps) => {
  const router = useRouter();
  const [search, setSearch] = useState("");

  return (
    <CommandResponsiveDialog
      open={open}
      onOpenChange={setOpen}
      shouldFilter={false}
    >
      <CommandInput
        placeholder="Type a command or search..."
        value={search}
        onValueChange={(value) => setSearch(value)}
      />
      <CommandList>
        <CommandEmpty>
          <span className="text-muted-foreground text-sm">
            No results found.
          </span>
        </CommandEmpty>
      </CommandList>
    </CommandResponsiveDialog>
  );
};
