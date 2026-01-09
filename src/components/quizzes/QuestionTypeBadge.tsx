import { ToggleLeft, CircleDot, ListChecks } from "lucide-react";
import { Badge } from "../ui/badge";

export const QuestionTypeBadge = ({ type }: { type: string }) => {
  const commonClasses = "mr-1 h-4 w-4";

  switch (type) {
    case "BOOLEAN":
      return (
        <Badge variant="outline" className="flex items-center gap-1">
          <ToggleLeft className={commonClasses} />
          Boolean
        </Badge>
      );

    case "SINGLE":
      return (
        <Badge variant="outline" className="flex items-center gap-1">
          <CircleDot className={commonClasses} />
          Single
        </Badge>
      );

    case "MULTIPLE":
      return (
        <Badge variant="outline" className="flex items-center gap-1">
          <ListChecks className={commonClasses} />
          Multiple
        </Badge>
      );

    default:
      return (
        <Badge variant="outline" className="flex items-center gap-1">
          {type}
        </Badge>
      );
  }
};
