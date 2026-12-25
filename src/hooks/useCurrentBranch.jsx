import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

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

const detectBranchSlug = () => {
  if (typeof window === "undefined") return null;

  // 1. Check query parameter (?branch=gulshan)
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get("branch");
  if (querySlug) return querySlug.trim().toLowerCase();

  // 2. Check path-based branch URL (e.g. https://your-app.vercel.app/gulshan)
  const segments = window.location.pathname.split("/").filter(Boolean);
  if (segments.length >= 1 && !RESERVED_PATHS.has(segments[0].toLowerCase())) {
    return segments[0].trim().toLowerCase();
  }

  // 3. Check custom subdomain (e.g. gulshan.nawabsbistro.com)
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

const useCurrentBranch = () => {
  const axiosPublic = useAxiosPublic();
  const slug = detectBranchSlug();

  const { data: currentBranch = null, isLoading } = useQuery({
    queryKey: ["currentBranch", slug],
    enabled: !!slug,
    queryFn: async () => {
      const res = await axiosPublic.get(`/branches/by-slug/${slug}`);
      return res.data;
    },
    retry: false,
  });

  return { currentBranch, branchSlug: slug, isBranchLoading: isLoading };
};

export default useCurrentBranch;
