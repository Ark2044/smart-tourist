
"use client";
import { useEffect } from "react";
import SmartTouristPlatform from "@/components/SmartTouristApp";
import { useAppDispatch } from "@/lib/store/hooks";
import { setViewMode } from "@/lib/store/appSlice";

export default function AuthorityPage() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setViewMode("authority"));
  }, [dispatch]);
  return <SmartTouristPlatform />;
}
