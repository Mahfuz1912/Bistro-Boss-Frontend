import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../hooks/useAxiosPublic";
import { BranchContext } from "./BranchContext";

const RESERVED_PATHS = new Set([
  "",
  "contact",
  "our-menu",
  "our-shop",
  "profile",
  "login",
  "register",
  "dashboard",
]);

const detectSlugFromUrl = () => {
  if (typeof window === "undefined") return null;

  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get("branch");
  if (querySlug) return querySlug.trim().toLowerCase();

  const segments = window.location.pathname.split("/").filter(Boolean);
  if (segments.length >= 1 && !RESERVED_PATHS.has(segments[0].toLowerCase())) {
    return segments[0].trim().toLowerCase();
  }

  const host = window.location.hostname.toLowerCase();
  const parts = host.split(".");
  if (host.endsWith(".localhost") && parts.length >= 2) {
    return parts[0] !== "www" ? parts[0] : null;
  }
  if (
    !host.endsWith(".vercel.app") &&
    !host.endsWith(".web.app") &&
    !host.endsWith(".netlify.app") &&
    parts.length >= 3 &&
    parts[0] !== "www"
  ) {
    return parts[0];
  }
  return null;
};

export const BranchProvider = ({ children }) => {
  const axiosPublic = useAxiosPublic();
  const [selectedSlug, setSelectedSlug] = useState(() => {
    return detectSlugFromUrl() || localStorage.getItem("bb-active-branch") || null;
  });

  const { data: branches = [], isLoading } = useQuery({
    queryKey: ["approvedBranches"],
    queryFn: async () => {
      const res = await axiosPublic.get("/branches");
      return Array.isArray(res.data) ? res.data : [];
    },
    staleTime: 60 * 1000,
  });

  const urlSlug = detectSlugFromUrl();
  const effectiveSlug = urlSlug || selectedSlug;

  const activeBranch =
    branches.find((b) => b.slug === effectiveSlug) ||
    branches.find((b) => b.isDefault) ||
    branches[0] ||
    null;

  useEffect(() => {
    if (activeBranch?.slug) {
      localStorage.setItem("bb-active-branch", activeBranch.slug);
    }
  }, [activeBranch?.slug]);

  const setActiveBranch = (branch) => {
    if (!branch?.slug) return;
    setSelectedSlug(branch.slug);
    localStorage.setItem("bb-active-branch", branch.slug);
  };

  return (
    <BranchContext.Provider
      value={{ branches, activeBranch, setActiveBranch, isBranchLoading: isLoading }}
    >
      {children}
    </BranchContext.Provider>
  );
};

export default BranchProvider;
