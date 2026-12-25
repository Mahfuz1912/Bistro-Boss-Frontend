import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiBell, FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:9000";
const POLL_INTERVAL_MS = 10000; // 10-second polling fallback for serverless (Vercel)

const formatRelativeTime = (dateStr) => {
  if (!dateStr) return "";
  const diffSec = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const NotificationBell = ({ iconClassName = "text-white" }) => {
  const { user, loading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const seenIdsRef = useRef(new Set());
  const initializedRef = useRef(false);

  const invalidateLiveQueries = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["adminStats"] });
    queryClient.invalidateQueries({ queryKey: ["userStats"] });
    queryClient.invalidateQueries({ queryKey: ["adminOrders"] });
    queryClient.invalidateQueries({ queryKey: ["paymentHistory"] });
    queryClient.invalidateQueries({ queryKey: ["allBookings"] });
    queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    queryClient.invalidateQueries({ queryKey: ["contactMessages"] });
  }, [queryClient]);

  const notifyNewItem = useCallback(
    (notif) => {
      if (!notif?._id || seenIdsRef.current.has(notif._id)) return;
      seenIdsRef.current.add(notif._id);
      toast.info(`${notif.title}: ${notif.message}`, {
        toastId: notif._id,
        autoClose: 4000,
      });
      invalidateLiveQueries();
    },
    [invalidateLiveQueries],
  );

  useEffect(() => {
    const token = localStorage.getItem("access-token");
    if (loading || !user?.email || !token) return;

    let cancelled = false;
    initializedRef.current = false;

    const fetchNotifications = async () => {
      try {
        const res = await axiosSecure.get("/notifications");
        if (cancelled) return;
        const list = res.data?.notifications || [];
        const unread = res.data?.unreadCount || 0;

        if (!initializedRef.current) {
          list.forEach((n) => {
            if (n._id) seenIdsRef.current.add(n._id);
          });
          initializedRef.current = true;
        } else {
          list.forEach((n) => {
            if (!n.read && n._id && !seenIdsRef.current.has(n._id)) {
              notifyNewItem(n);
            }
          });
        }

        setNotifications(list);
        setUnreadCount(unread);
      } catch {
        // Ignore transient network errors during background polling
      }
    };

    // Initial load + 10-second polling (works reliably on Vercel Serverless)
    fetchNotifications();
    const pollTimer = setInterval(fetchNotifications, POLL_INTERVAL_MS);

    // Optional live SSE stream (instant push on persistent servers like local/Railway/Render)
    let eventSource = null;
    try {
      eventSource = new EventSource(
        `${SERVER_URL}/notifications/stream?token=${encodeURIComponent(token)}`,
      );
      eventSource.addEventListener("notification", (event) => {
        try {
          const newNotif = JSON.parse(event.data);
          if (newNotif?._id && !seenIdsRef.current.has(newNotif._id)) {
            setNotifications((prev) =>
              [newNotif, ...prev.filter((n) => n._id !== newNotif._id)].slice(
                0,
                30,
              ),
            );
            setUnreadCount((prev) => prev + 1);
            notifyNewItem(newNotif);
          }
        } catch {
          // Ignore malformed event payload
        }
      });
      eventSource.onerror = () => {
        // Close SSE gracefully if serverless rejects long-lived stream; polling continues
        if (eventSource) {
          eventSource.close();
          eventSource = null;
        }
      };
    } catch {
      // Fallback to polling only
    }

    return () => {
      cancelled = true;
      clearInterval(pollTimer);
      if (eventSource) eventSource.close();
    };
  }, [user?.email, loading, axiosSecure, notifyNewItem]);

  if (!user) return null;

  const handleMarkAllRead = async () => {
    try {
      await axiosSecure.patch("/notifications/read-all");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Mark all read error:", err);
    }
  };

  const handleClickNotification = async (notif) => {
    if (!notif.read) {
      try {
        await axiosSecure.patch(`/notifications/${notif._id}/read`);
        setNotifications((prev) =>
          prev.map((n) => (n._id === notif._id ? { ...n, read: true } : n)),
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch (err) {
        console.error("Mark read error:", err);
      }
    }
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    if (notif.link) {
      navigate(notif.link);
    }
  };

  return (
    <div className="dropdown dropdown-end">
      <div
        role="button"
        tabIndex={0}
        className="btn btn-ghost btn-circle btn-sm sm:btn-md relative"
        aria-label={`Notifications (${unreadCount} unread)`}
      >
        <FiBell className={`text-xl ${iconClassName}`} />
        {unreadCount > 0 && (
          <span className="badge badge-xs sm:badge-sm font-bold text-white bg-amber-600 border-none absolute -top-0.5 -right-0.5 min-w-5 h-5 animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </div>

      <div
        tabIndex={0}
        className="dropdown-content mt-3 w-80 sm:w-96 rounded-xl bg-white text-gray-800 shadow-2xl border border-gray-200 z-50 overflow-hidden font-inter"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-[#151515] text-white">
          <span className="font-semibold text-sm">
            Notifications {unreadCount > 0 ? `(${unreadCount})` : ""}
          </span>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="text-xs text-[#D1A054] hover:underline inline-flex items-center gap-1"
            >
              <FiCheckCircle /> Mark all read
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
          {notifications.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-8">
              No notifications yet.
            </p>
          ) : (
            notifications.map((notif) => (
              <button
                key={notif._id}
                type="button"
                onClick={() => handleClickNotification(notif)}
                className={`w-full text-left px-4 py-3 hover:bg-amber-50/70 transition-colors block ${
                  notif.read ? "bg-white" : "bg-amber-50/40"
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <p className="font-semibold text-sm text-gray-900">
                    {!notif.read && (
                      <span className="inline-block w-2 h-2 rounded-full bg-[#D1A054] mr-1.5" />
                    )}
                    {notif.title}
                  </p>
                  <span className="text-[11px] text-gray-400 shrink-0">
                    {formatRelativeTime(notif.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-0.5 leading-snug">
                  {notif.message}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationBell;
