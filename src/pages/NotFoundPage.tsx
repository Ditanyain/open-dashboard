import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Link } from "react-router-dom";

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>404 - Tidak Ditemukan</EmptyTitle>
            <EmptyDescription>
              Halaman yang kamu cari tidak tersedia atau sudah dipindahkan
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Link to="/">
              <Button className="cursor-pointer">
                Kembali ke beranda <ArrowUpRight />
              </Button>
            </Link>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  );
};

export default NotFoundPage;
