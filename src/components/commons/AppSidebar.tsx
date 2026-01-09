import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  FileQuestion,
  Layout,
  ListCheck,
  ShieldUser,
  Sparkle,
} from "lucide-react";

import { AppSidebarNav } from "./AppSidebarNav";
import { SidebarProfile } from "./AppSidebarProfile";
import { useAuth } from "@/features/authentications/useAuth";
import { ProfileDialog } from "../profile/ProfileDialog";

import DitanyainLogo from "@/assets/logo.svg";

const AppSidebar: React.FC = () => {
  const { user } = useAuth();

  const [openProfile, setOpenProfile] = useState(false);

  return (
    <>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="data-[slot=sidebar-menu-button]:!p-1.5"
                asChild
              >
                <Link to="/">
                  <img src={DitanyainLogo} className="!size-5 dark:invert" />
                  <span className="text-base font-semibold">Ditanyain</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <AppSidebarNav
            items={[
              {
                title: "Dashboard",
                url: "/",
                icon: Layout,
              },
            ]}
          />

          <AppSidebarNav
            label="Quizzes"
            items={[
              {
                title: "Quizzes",
                url: "/quizzes",
                icon: FileQuestion,
              },
              {
                title: "Quiz Generations",
                url: "/quizzes/generations",
                icon: Sparkle,
              },
            ]}
          />

          <AppSidebarNav
            label="Attempts"
            items={[
              {
                title: "Attempts",
                url: "/attempts",
                icon: ListCheck,
              },
            ]}
          />

          {user?.role === "SUPERUSER" && (
            <AppSidebarNav
              label="Superuser"
              items={[
                {
                  title: "Administrators",
                  url: "/administrators",
                  icon: ShieldUser,
                },
              ]}
            />
          )}
        </SidebarContent>

        <SidebarFooter>
          <SidebarProfile onOpenProfile={() => setOpenProfile(true)} />
        </SidebarFooter>
      </Sidebar>

      <ProfileDialog open={openProfile} onOpenChange={setOpenProfile} />
    </>
  );
};

export { AppSidebar };
