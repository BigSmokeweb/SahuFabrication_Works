"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Inbox,
  Mail,
  Clock3,
  LockKeyhole,
  LogOut,
  RefreshCw,
  Search,
  Phone,
  Check,
  MessageCircle,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import type { EnquiryRecord } from "@/lib/enquiry-store";
import styles from "./admin-desk.module.css";

const statuses = ["New", "Contacted", "Quoted", "Completed"] as const;
const date = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
type View = "All" | "New" | "Follow-ups" | "Completed";
const whatsappNumber = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
};

export function AdminDesk({
  configured,
  authenticated,
  demoRecords,
}: {
  configured: boolean;
  authenticated: boolean;
  demoRecords?: EnquiryRecord[];
}) {
  const demo = !!demoRecords;
  const [signedIn, setSignedIn] = useState(authenticated || demo);
  const [records, setRecords] = useState<EnquiryRecord[]>(demoRecords || []);
  const [selectedId, setSelectedId] = useState<string | null>(
    demoRecords?.[0]?.id || null,
  );
  const [view, setView] = useState<View>("All");
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(authenticated && !demo);
  const [loaded, setLoaded] = useState(demo);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [note, setNote] = useState(demoRecords?.[0]?.note || "");
  const [status, setStatus] = useState<EnquiryRecord["status"]>(
    demoRecords?.[0]?.status || "New",
  );
  const selected = records.find((item) => item.id === selectedId);
  const detailRef = useRef<HTMLElement>(null);
  const inboxRef = useRef<HTMLElement>(null);
  const dirty =
    !!selected && (note !== selected.note || status !== selected.status);
  const visible = records.filter(
    (item) =>
      (view === "All" ||
        (view === "Follow-ups"
          ? ["Contacted", "Quoted"].includes(item.status)
          : item.status === view)) &&
      `${item.name} ${item.service} ${item.phone}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function discardAllowed() {
    return (
      !dirty || window.confirm("Discard your unsaved changes to this enquiry?")
    );
  }

  function showMobilePanel(panel: HTMLElement | null) {
    if (!panel || !window.matchMedia("(max-width: 650px)").matches) return;
    requestAnimationFrame(() => {
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    });
  }

  async function load(next = 0) {
    if (demo) {
      setFeedback(
        "You are viewing sample enquiries. Nothing is sent or stored.",
      );
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/enquiries?offset=${next}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json();
      if (response.status === 401) {
        setSignedIn(false);
        setRecords([]);
        setSelectedId(null);
        throw new Error(data.message);
      }
      if (!response.ok) throw new Error(data.message);
      const incoming = data.records as EnquiryRecord[];
      setRecords((current) =>
        next
          ? [
              ...new Map(
                [...current, ...incoming].map((item) => [item.id, item]),
              ).values(),
            ]
          : incoming,
      );
      if (!next) {
        const item =
          incoming.find((item) => item.id === selectedId) || incoming[0];
        setSelectedId(item?.id || null);
        setNote(item?.note || "");
        setStatus(item?.status || "New");
      }
      setOffset(data.nextOffset);
      setLoaded(true);
      setFeedback("Inbox updated.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load enquiries. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!signedIn || demo) return;
    let active = true;
    fetch("/api/admin/enquiries?offset=0", {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return data;
      })
      .then((data) => {
        if (!active) return;
        setRecords(data.records);
        setOffset(data.nextOffset);
        setLoaded(true);
        const item = data.records[0] as EnquiryRecord | undefined;
        setSelectedId(item?.id || null);
        setNote(item?.note || "");
        setStatus(item?.status || "New");
      })
      .catch((err) => {
        if (active)
          setError(
            err instanceof Error ? err.message : "Could not load enquiries.",
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [signedIn, demo]);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      const response = await fetch("/api/admin/login", {
        signal: AbortSignal.timeout(15000),
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.get("email"),
          password: values.get("password"),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      form.reset();
      setLoading(true);
      setSignedIn(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    if (!discardAllowed()) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok)
        throw new Error("Sign-out could not be confirmed. Please try again.");
      setSignedIn(false);
      setRecords([]);
      setSelectedId(null);
      setNote("");
      setLoaded(false);
      setFeedback("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    if (!selected) return;
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      let updated = {
        ...selected,
        note,
        status,
        version: selected.version + 1,
      };
      if (!demo) {
        const response = await fetch("/api/admin/enquiries", {
          signal: AbortSignal.timeout(15000),
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: selected.id,
            note,
            status,
            version: selected.version,
          }),
        });
        const data = await response.json();
        if (response.status === 401) {
          setSignedIn(false);
          setRecords([]);
          setSelectedId(null);
        }
        if (!response.ok) throw new Error(data.message);
        updated = data.record;
      }
      setRecords((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
      setNote(updated.note);
      setStatus(updated.status);
      setFeedback(
        demo
          ? "Sample enquiry updated. No customer data was changed."
          : "Status and internal note saved.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Changes could not be saved. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.desk}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand}>
          <Image src="/images/sahu-awning.svg" alt="" width={64} height={30} />
          <span>
            <strong>Sahu Fabrication Works</strong>
            <small>Enquiry desk</small>
          </span>
        </Link>
        <div className={styles.topActions}>
          <span className={styles.private}>
            <LockKeyhole size={15} />{" "}
            {demo ? "Design preview" : "Private workspace"}
          </span>
          {signedIn && !demo && (
            <button
              className={styles.quietButton}
              onClick={logout}
              disabled={busy || loading}
            >
              <LogOut size={16} />
              Sign out
            </button>
          )}
        </div>
      </header>
      {demo && (
        <div className={styles.demo}>
          Sample enquiries only. This preview does not send messages or save
          customer information.
        </div>
      )}
      {!signedIn ? (
        <section className={styles.login} aria-labelledby="admin-title">
          <div className={styles.loginIntro}>
            <span className={styles.lock}>
              <ShieldCheck size={28} />
            </span>
            <p className={styles.eyebrow}>FOR YOUR TEAM</p>
            <h1 id="admin-title">
              Your workshop.
              <br />
              Your enquiry desk.
            </h1>
            <p>
              Keep every customer requirement in one place, from the first
              conversation to the finished work.
            </p>
            <Link href="/" className={styles.back}>
              <ArrowLeft size={16} />
              Back to website
            </Link>
          </div>
          <div className={styles.loginPanel}>
            <h2>Welcome back.</h2>
            <p className={styles.muted}>Sign in to manage your enquiries.</p>
            {!configured ? (
              <div className={styles.setup}>
                <LockKeyhole size={20} />
                <h3>Private desk awaiting setup</h3>
                <p>
                  Admin access and secure storage must be configured before
                  sign-in opens. Customer enquiries are never publicly
                  accessible.
                </p>
              </div>
            ) : (
              <form onSubmit={login}>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    maxLength={254}
                  />
                </label>
                <label>
                  Password
                  <input
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    maxLength={256}
                  />
                </label>
                <button
                  className={styles.primaryButton}
                  disabled={busy || loading}
                >
                  {busy ? "Signing in…" : "Sign in securely"}
                </button>
                <p className={styles.small}>
                  For authorised Sahu Fabrication Works staff only.
                </p>
              </form>
            )}
            {error && (
              <p role="alert" className={styles.error}>
                {error}
              </p>
            )}
          </div>
        </section>
      ) : (
        <div className={styles.shell}>
          <aside className={styles.sidebar}>
            <p className={styles.navCaption}>WORKSPACE</p>
            {(
              [
                ["All", Inbox, "All enquiries"],
                ["New", Mail, "New enquiries"],
                ["Follow-ups", Clock3, "Follow-ups"],
                ["Completed", Check, "Completed"],
              ] as const
            ).map(([key, Icon, label]) => (
              <button
                key={key}
                aria-pressed={view === key}
                className={styles.navButton}
                onClick={() => setView(key)}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
            <Link href="/" className={styles.websiteLink}>
              <ArrowLeft size={16} />
              View website
            </Link>
          </aside>
          <section className={styles.workspace} aria-labelledby="desk-title">
            <div className={styles.heading}>
              <div>
                <p className={styles.eyebrow}>CUSTOMER REQUIREMENTS</p>
                <h1 id="desk-title">Your enquiry desk.</h1>
                <p className={styles.muted}>
                  Every requirement. One place to follow up.
                </p>
              </div>
              <button
                className={styles.secondaryButton}
                disabled={loading || busy}
                onClick={() => {
                  if (discardAllowed()) void load();
                }}
              >
                <RefreshCw size={16} />
                {loading ? "Refreshing…" : "Refresh inbox"}
              </button>
            </div>
            <div className={styles.stats}>
              {(
                [
                  [
                    "New enquiries",
                    records.filter((item) => item.status === "New").length,
                  ],
                  [
                    "In progress",
                    records.filter((item) =>
                      ["Contacted", "Quoted"].includes(item.status),
                    ).length,
                  ],
                  [
                    "Completed",
                    records.filter((item) => item.status === "Completed")
                      .length,
                  ],
                ] as const
              ).map(([label, count]) => (
                <div className={styles.stat} key={label}>
                  <span>{label}</span>
                  <strong>{count}</strong>
                  <small>In loaded enquiries</small>
                </div>
              ))}
            </div>
            <div className={styles.feedback} aria-live="polite">
              {feedback}
            </div>
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
            <div className={styles.work}>
              <section
                ref={inboxRef}
                tabIndex={-1}
                className={styles.inbox}
                aria-label="Enquiry list"
              >
                <label className={styles.search}>
                  <Search size={18} />
                  <span className="sr-only">Search loaded enquiries</span>
                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search name, phone or service"
                  />
                </label>
                <div className={styles.list}>
                  <div className={styles.listHeading}>
                    <strong>{view === "All" ? "All enquiries" : view}</strong>
                    <span>{visible.length} shown</span>
                  </div>
                  {visible.map((item) => (
                    <button
                      key={item.id}
                      className={styles.enquiry}
                      aria-pressed={selectedId === item.id}
                      disabled={busy || loading}
                      onClick={() => {
                        if (discardAllowed()) {
                          setSelectedId(item.id);
                          setNote(item.note);
                          setStatus(item.status);
                          setFeedback("");
                          setError("");
                          showMobilePanel(detailRef.current);
                        }
                      }}
                    >
                      <span className={styles.row}>
                        <strong>{item.name}</strong>
                        <span
                          className={`${styles.badge} ${item.status === "New" ? styles.newBadge : ""}`}
                        >
                          {item.status}
                        </span>
                      </span>
                      <span className={styles.service}>{item.service}</span>
                      <time dateTime={item.createdAt}>
                        {date(item.createdAt)}
                      </time>
                    </button>
                  ))}
                  {!visible.length && (
                    <div className={styles.empty}>
                      <Inbox size={30} />
                      <h3>
                        {loading
                          ? "Loading enquiries…"
                          : !loaded && error
                            ? "Inbox unavailable"
                            : search || view !== "All"
                              ? "No matching enquiries"
                              : "Your next project starts here."}
                      </h3>
                      <p>
                        {search || view !== "All"
                          ? "Try another search or enquiry view."
                          : "New website enquiries will appear here once customers submit the contact form."}
                      </p>
                    </div>
                  )}
                </div>
                {offset !== null && (
                  <button
                    className={styles.secondaryButton}
                    disabled={loading || busy}
                    onClick={() => void load(offset)}
                  >
                    {loading ? "Loading…" : "Load older enquiries"}
                  </button>
                )}
              </section>
              <section
                ref={detailRef}
                tabIndex={-1}
                className={styles.details}
                aria-label="Selected enquiry"
              >
                <button
                  className={`${styles.quietButton} ${styles.mobileBack}`}
                  onClick={() => showMobilePanel(inboxRef.current)}
                >
                  <ArrowLeft size={16} />
                  Back to enquiries
                </button>
                {selected ? (
                  <>
                    <p className={styles.eyebrow}>
                      ENQUIRY · {selected.id.slice(0, 8).toUpperCase()}
                    </p>
                    <h2>{selected.name}</h2>
                    <time
                      className={styles.muted}
                      dateTime={selected.createdAt}
                    >
                      {date(selected.createdAt)}
                    </time>
                    <hr />
                    <div className={styles.contactActions}>
                      {demo ? (
                        <span className={styles.muted}>
                          Customer contact details appear here.
                        </span>
                      ) : (
                        <>
                          <a
                            href={`tel:${selected.phone.replace(/[^+\d]/g, "")}`}
                          >
                            <Phone size={16} />
                            {selected.phone}
                          </a>
                          {selected.email && (
                            <a
                              href={`mailto:${encodeURIComponent(selected.email)}`}
                            >
                              <Mail size={16} />
                              {selected.email}
                            </a>
                          )}
                          <a
                            href={`https://wa.me/${whatsappNumber(selected.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle size={16} />
                            Open WhatsApp
                          </a>
                        </>
                      )}
                    </div>
                    <hr />
                    <span className={styles.label}>Required service</span>
                    <p className={styles.requirement}>{selected.service}</p>
                    <span className={styles.label}>Customer’s message</span>
                    <p className={styles.message}>{selected.message}</p>
                    <hr />
                    <label className={styles.field}>
                      Enquiry status
                      <select
                        value={status}
                        disabled={busy || loading}
                        onChange={(event) =>
                          setStatus(
                            event.target.value as EnquiryRecord["status"],
                          )
                        }
                      >
                        {statuses.map((value) => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
                    </label>
                    <label className={styles.field}>
                      Internal note
                      <textarea
                        value={note}
                        maxLength={4000}
                        disabled={busy || loading}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder="Measurements, visit details or next steps…"
                      />
                    </label>
                    <p className={styles.small}>
                      Private to your team. Customers do not receive these
                      notes.
                    </p>
                    <button
                      className={styles.primaryButton}
                      onClick={save}
                      disabled={!dirty || busy || loading}
                    >
                      <Check size={17} />
                      {busy ? "Saving…" : "Save changes"}
                    </button>
                    {dirty && (
                      <span className={styles.unsaved}>Unsaved changes</span>
                    )}
                  </>
                ) : (
                  <div className={styles.empty}>
                    <Mail size={30} />
                    <h2>Select an enquiry.</h2>
                    <p>
                      Customer details and project requirements will appear
                      here.
                    </p>
                  </div>
                )}
              </section>
            </div>
          </section>
        </div>
      )}
      <footer className={styles.footer}>
        <LockKeyhole size={14} />
        {demo
          ? "Preview only · Fictional customer information"
          : "Private customer information · Sign out when you finish"}
      </footer>
    </div>
  );
}
