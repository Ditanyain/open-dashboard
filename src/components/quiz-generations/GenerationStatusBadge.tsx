import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle, TimerOff } from "lucide-react";

export const GenerationStatusBadge = ({ status }: { status: string }) => {
  if (status === "DONE") {
    return (
      <Badge variant="outline">
        <CheckCircle size={14} /> Done
      </Badge>
    );
  }

  if (status === "TIMEOUT") {
    return (
      <Badge variant="outline">
        <TimerOff size={14} /> Timeout
      </Badge>
    );
  }

  return (
    <Badge variant="outline">
      <Loader2 size={14} className="animate-spin" /> Processing
    </Badge>
  );
};
