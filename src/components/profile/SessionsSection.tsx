import {
  Laptop,
  Smartphone,
  Tablet,
  MapPin,
  Loader2,
  Calendar,
  Network,
} from "lucide-react";
import { useSessions } from "@/features/sessions/hooks";
import type { SessionItem } from "@/features/sessions/types";
import { formatLocalDateTime } from "@/lib/utils";
import { useAuth } from "@/features/authentications/useAuth";
import { Badge } from "../ui/badge";
import { DeleteOtherSessions } from "./DeleteOtherSessions";

const getDeviceIcon = (deviceType: string | null) => {
  switch (deviceType) {
    case "mobile":
      return Smartphone;
    case "tablet":
      return Tablet;
    case "desktop":
    case null:
    default:
      return Laptop;
  }
};

const getDeviceLabel = (session: SessionItem) => {
  if (session.device.os) return session.device.os;
  if (session.device.deviceType) return session.device.deviceType;
  return "Unknown device";
};

const formatLocation = (session: SessionItem) => {
  const { city, country } = session.location;

  if (!city && !country) return "Unknown location";
  if (city && country) return `${city}, ${country}`;
  return city ?? country ?? "Unknown location";
};

const SessionsSection = () => {
  const { sessions, loading, error } = useSessions();
  const { user } = useAuth();

  const sortedSessions = [...sessions].sort((a, b) => {
    if (!user?.sessionId) return 0;

    if (a.sessionId === user.sessionId) return -1;
    if (b.sessionId === user.sessionId) return 1;

    return 0;
  });

  return (
    <section className="mt-6">
      <h3 className="font-semibold text-base">Sessions</h3>
      <p className="text-sm text-muted-foreground mb-4">
        See devices that are currently logged into your administrator account.
      </p>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading sessions...
        </div>
      )}

      {error && !loading && (
        <p className="text-sm text-red-500">Failed to load sessions: {error}</p>
      )}

      {!loading && !error && (
        <>
          {sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No active sessions found.
            </p>
          ) : (
            <ul className="divide-y">
              {sortedSessions.map((session) => {
                const Icon = getDeviceIcon(session.device.deviceType);

                return (
                  <li
                    key={session.sessionId}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold">
                            {getDeviceLabel(session)}
                          </span>
                          <p className="text-xs text-muted-foreground">
                            {session.device.browser ?? "Unknown browser"}
                          </p>
                          {session.sessionId === user?.sessionId && (
                            <Badge>This device</Badge>
                          )}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Network className="h-3 w-3" />
                            {session.ipAddress}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {formatLocation(session)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatLocalDateTime(session.createdAt, {
                              second: undefined,
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
      <DeleteOtherSessions />
    </section>
  );
};

export { SessionsSection };
