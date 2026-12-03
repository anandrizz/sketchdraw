"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Loader2, Plus, Trash2, Users } from "lucide-react";
import { getUserFromToken, isLoggedIn } from "../../lib/auth";
import api from "../../lib/api";
import Footer from "../../components/layout/Footer";
import ThemeToggle from "../../components/theme/ThemeToggle";

interface Room {
  id: number;
  slug: string;
  createdAt: string;
  adminId: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [rooms, setRooms] = useState<Room[]>([]);
  const [roomName, setRoomName] = useState("");
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);

  const [user, setUser] = useState<ReturnType<typeof getUserFromToken>>(null);

  useEffect(() => {
    setUser(getUserFromToken());
  }, []);

  const fetchRooms = useCallback(async () => {
    setLoadingRooms(true);
    setError(null);
    try {
      const res = await api.get<{ rooms: Room[] }>("/room/my-rooms");
      setRooms(res.data.rooms);
    } catch {
      setError("Failed to load rooms. Please try again.");
    } finally {
      setLoadingRooms(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.push("/signin");
      return;
    }
    fetchRooms();
  }, [router, fetchRooms]);

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = roomName.trim();
    if (!slug) return;

    setCreating(true);
    setCreateError(null);

    try {
      await api.post("/room/create", { slug });
      setRoomName("");
      await fetchRooms();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Failed to create room.";
      setCreateError(msg);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteRoom = async (roomId: number) => {
    setDeletingId(roomId);
    try {
      await api.delete(`/room/${roomId}`);
      setRooms((prev) => prev.filter((r) => r.id !== roomId));
    } catch {
      // silently ignore — room list will still be consistent
    } finally {
      setDeletingId(null);
    }
  };

  const handleJoinRoom = (id: number) => {
    router.push(`/canvas/${id}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#FF4D00]" />
            sketchdraw.
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/pricing"
              className="hidden text-sm text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] sm:inline-flex"
            >
              Pricing
            </Link>

            {user && (
              <span className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] sm:inline-flex">
                @{user.username}
              </span>
            )}

            <button
              onClick={() => {
                localStorage.removeItem("bb_token");
                router.push("/signin");
              }}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16 pt-10 lg:px-8 lg:pt-14">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              Workspace · {rooms.length}{" "}
              {rooms.length === 1 ? "room" : "rooms"}
            </div>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
              Your rooms.
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Create a new board or jump back into an existing room to sketch
              together.
            </p>
          </div>
        </div>

        {/* Create room bento card */}
        <div className="mb-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <form onSubmit={handleCreateRoom}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="dashboard-room-name"
                type="text"
                placeholder="Enter a unique room name (4–21 characters)"
                value={roomName}
                onChange={(e) => {
                  setRoomName(e.target.value);
                  setCreateError(null);
                }}
                className="h-12 flex-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:bg-[var(--bg-surface)]"
              />
              <button
                id="dashboard-create-room"
                type="submit"
                disabled={creating || !roomName.trim()}
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#FF4D00] px-6 text-sm font-medium text-white transition hover:bg-[#E04400] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {creating ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <Plus size={16} />
                    Create room
                  </>
                )}
              </button>
            </div>
          </form>

          {createError && (
            <p className="mt-3 text-xs font-medium text-[var(--error-text)]">
              {createError}
            </p>
          )}
        </div>

        {/* Rooms list bento card */}
        <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {/* List header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-6 py-3.5">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-[var(--text-secondary)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Rooms
              </span>
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Click any room to open canvas
            </span>
          </div>

          {/* States */}
          {loadingRooms ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-[var(--text-secondary)]">
              <Loader2 size={16} className="animate-spin" />
              Loading rooms…
            </div>
          ) : error ? (
            <div className="py-14 text-center">
              <p className="mb-3 text-sm text-[var(--error-text)]">{error}</p>
              <button
                onClick={fetchRooms}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
              >
                Try again
              </button>
            </div>
          ) : rooms.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No rooms yet.
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Create your first room above to start sketching.
              </p>
            </div>
          ) : (
            <ul>
              {rooms.map((room, idx) => {
                const isOwner = user?.userId === room.adminId;
                const isDeleting = deletingId === room.id;
                const isLast = idx === rooms.length - 1;

                return (
                  <li
                    key={room.id}
                    className={`flex flex-col gap-3 px-6 py-4 transition hover:bg-[var(--bg-surface-muted)] sm:flex-row sm:items-center sm:gap-0 ${
                      !isLast ? "border-b border-[var(--border-subtle)]" : ""
                    }`}
                  >
                    {/* Left: room identity */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2.5">
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                          {room.slug}
                        </p>
                        {isOwner && (
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                            Owner
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Room #{room.id}
                      </p>
                    </div>

                    {/* Middle: metadata */}
                    <div className="shrink-0 sm:px-6">
                      <p className="text-xs text-[var(--text-secondary)]">
                        Created{" "}
                        {new Date(room.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Right: actions */}
                    <div className="flex shrink-0 items-center gap-2">
                      {isOwner && (
                        <button
                          id={`dashboard-delete-room-${room.id}`}
                          onClick={() => handleDeleteRoom(room.id)}
                          disabled={isDeleting}
                          aria-label={`Delete room ${room.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--error-border)] bg-[var(--error-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--error-text)] transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <Trash2 size={12} />
                          )}
                          Delete
                        </button>
                      )}

                      <button
                        id={`dashboard-join-room-${room.id}`}
                        onClick={() => handleJoinRoom(room.id)}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-1.5 text-xs font-medium text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
                      >
                        Join room
                        <ArrowUpRight
                          size={12}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
