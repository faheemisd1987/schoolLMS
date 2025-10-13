// src/pages/panels/Teacher/TeacherFeedback.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Modal from "../../../components/common/Modal";
import {
  FaPlus,
  FaReply,
  FaEnvelopeOpenText,
  FaRegEnvelope,
  FaDownload,
  FaFilter,
  FaTrash,
} from "react-icons/fa";
// import axios from "axios"; // uncomment when ready to integrate

// KEY used in localStorage so you can replace with API easily later
const LS_KEY = "lms_feedback_threads";

function nowIso() {
  return new Date().toISOString();
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function TeacherFeedback() {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);

  // UI state
  const [threads, setThreads] = useState([]);
  const [filter, setFilter] = useState("all"); // all | unread | read
  const [search, setSearch] = useState("");
  const [openThread, setOpenThread] = useState(null); // thread id
  const [showCompose, setShowCompose] = useState(false);
  const [composeFor, setComposeFor] = useState({ type: "parent", toId: null });

  // load teacher and threads
  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "teacher") {
      navigate("/login");
      return;
    }
    setTeacher(logged);

    // Try loading from API (placeholder)
    // axios.get('/api/feedback/threads').then(...)

    // load localStorage fallback
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        setThreads(JSON.parse(raw));
        return;
      } catch {}
    }

    // seed demo threads
    const seed = [
      {
        id: "t1",
        subject: "Homework difficulty - Ali's parent",
        participant: { id: "p1", name: "Mrs. Khan (Parent of Ali)" },
        createdAt: nowIso(),
        unread: true,
        messages: [
          {
            id: "m1",
            from: "parent",
            author: "Mrs. Khan",
            text: "Teacher, homework 1 seems tough for Ali. Can you provide guidance?",
            at: nowIso(),
            attachments: [],
          },
        ],
      },
      {
        id: "t2",
        subject: "Request for meeting - Sara's parent",
        participant: { id: "p2", name: "Mr. Ahmed (Parent of Sara)" },
        createdAt: nowIso(),
        unread: false,
        messages: [
          {
            id: "m1",
            from: "parent",
            author: "Mr. Ahmed",
            text: "Can we schedule a quick meeting regarding Sara's performance?",
            at: nowIso(),
            attachments: [],
          },
          {
            id: "m2",
            from: "teacher",
            author: teacher?.name || "Teacher",
            text: "Sure — please suggest a time tomorrow 3-4pm.",
            at: nowIso(),
            attachments: [],
          },
        ],
      },
    ];
    localStorage.setItem(LS_KEY, JSON.stringify(seed));
    setThreads(seed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // persist helper (replace with API call when ready)
  const persist = (next) => {
    setThreads(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
    // axios.post('/api/feedback/threads/save', next) ...
  };

  const filtered = useMemo(() => {
    let arr = threads.slice();
    if (filter === "unread") arr = arr.filter((t) => t.unread);
    if (filter === "read") arr = arr.filter((t) => !t.unread);
    if (search.trim()) {
      const q = search.toLowerCase();
      arr = arr.filter(
        (t) =>
          t.subject.toLowerCase().includes(q) ||
          t.participant.name.toLowerCase().includes(q) ||
          t.messages.some((m) => m.text.toLowerCase().includes(q))
      );
    }
    // latest first
    arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return arr;
  }, [threads, filter, search]);

  const open = (thread) => {
    setOpenThread(thread.id);
    // mark as read locally
    const updated = threads.map((t) =>
      t.id === thread.id ? { ...t, unread: false } : t
    );
    persist(updated);
  };

  const sendReply = (threadId, text, attachments = []) => {
    if (!text?.trim()) return;
    const msg = {
      id: `m_${Date.now()}`,
      from: "teacher",
      author: teacher?.name || "Teacher",
      text,
      at: nowIso(),
      attachments,
    };
    const updated = threads.map((t) =>
      t.id === threadId
        ? { ...t, messages: [...t.messages, msg], unread: false }
        : t
    );
    persist(updated);
  };

  const createThread = (
    subject,
    toParticipant,
    messageText,
    attachments = []
  ) => {
    const thread = {
      id: `t_${Date.now()}`,
      subject,
      participant: toParticipant,
      createdAt: nowIso(),
      unread: false,
      messages: [
        {
          id: `m_${Date.now()}_0`,
          from: "teacher",
          author: teacher?.name || "Teacher",
          text: messageText,
          at: nowIso(),
          attachments,
        },
      ],
    };
    const next = [thread, ...threads];
    persist(next);
    setShowCompose(false);
    setOpenThread(thread.id);
  };

  const markAsUnread = (threadId) => {
    const updated = threads.map((t) =>
      t.id === threadId ? { ...t, unread: true } : t
    );
    persist(updated);
  };

  const deleteThread = (threadId) => {
    if (!confirm("Delete this thread? This removes it locally.")) return;
    const updated = threads.filter((t) => t.id !== threadId);
    persist(updated);
    if (openThread === threadId) setOpenThread(null);
  };

  const exportThread = (threadId) => {
    const t = threads.find((x) => x.id === threadId);
    if (!t) return;
    const rows = [
      ["Author", "Date", "Message"],
      ...t.messages.map((m) => [
        m.author,
        formatDate(m.at),
        m.text.replace(/\n/g, " "),
      ]),
    ];
    const csv = rows
      .map((r) =>
        r.map((c) => `"${(c || "").toString().replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `feedback_thread_${t.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Compose modal form submit
  const handleCompose = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const toName = fd.get("toName") || "Parent";
    const subject = fd.get("subject");
    const text = fd.get("message");
    // attachments handling skipped (placeholder)
    createThread(
      subject,
      { id: `p_custom_${Date.now()}`, name: toName },
      text,
      []
    );
  };

  return (
    <DashboardLayout user={teacher}>
      <div className="relative w-full min-h-screen p-6 text-white">
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div>
            <h1 className="text-2xl font-bold">💬 Feedback & Messages</h1>
            <p className="text-sm text-gray-300 mt-1">
              Two-way communication with parents — view, reply, and send
              feedback.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-white/6 border border-white/10 rounded-xl px-3 py-2 gap-2">
              <FaFilter className="text-gray-300" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-transparent outline-none text-sm"
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
              </select>
            </div>

            <div className="flex items-center bg-white/6 border border-white/10 rounded-xl px-3 py-2 gap-2 w-[320px]">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search threads or messages..."
                className="bg-transparent outline-none text-sm w-full"
              />
            </div>

            <button
              onClick={() => {
                setComposeFor({ type: "parent", toId: null });
                setShowCompose(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl"
            >
              <FaPlus /> New Feedback
            </button>
          </div>
        </div>

        {/* Main layout: threads list + thread detail */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Threads list */}
          <div className="col-span-1 bg-white/6 border border-white/10 rounded-2xl overflow-hidden shadow-lg">
            <div className="p-4 border-b border-white/10">
              <div className="text-sm text-gray-300">Threads</div>
            </div>

            <div className="max-h-[60vh] overflow-auto">
              {filtered.length === 0 && (
                <div className="p-4 text-gray-400">No threads found.</div>
              )}
              {filtered.map((t) => (
                <motion.div
                  key={t.id}
                  whileHover={{ scale: 1.01 }}
                  className={`p-4 border-b border-white/8 cursor-pointer flex justify-between items-start ${
                    t.unread ? "bg-white/5" : ""
                  }`}
                  onClick={() => open(t)}
                >
                  <div>
                    <div className="font-semibold">{t.subject}</div>
                    <div className="text-xs text-gray-300">
                      {t.participant.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-2 line-clamp-2">
                      {t.messages[t.messages.length - 1]?.text}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-gray-400">
                      {formatDate(t.createdAt)}
                    </div>
                    <div className="mt-2">
                      {t.unread ? (
                        <FaRegEnvelope className="text-yellow-300" />
                      ) : (
                        <FaEnvelopeOpenText className="text-green-300" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Thread detail */}
          <div className="lg:col-span-2 bg-white/6 border border-white/10 rounded-2xl shadow-lg p-4">
            {!openThread && (
              <div className="text-center text-gray-400 p-12">
                Select a thread to view the conversation, or start a new one.
              </div>
            )}

            {openThread &&
              (() => {
                const thread = threads.find((t) => t.id === openThread);
                if (!thread)
                  return <div className="text-gray-400">Thread not found.</div>;
                return (
                  <div className="flex flex-col h-[60vh]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-lg font-semibold">
                          {thread.subject}
                        </div>
                        <div className="text-xs text-gray-300">
                          {thread.participant.name} ·{" "}
                          {formatDate(thread.createdAt)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => exportThread(thread.id)}
                          className="px-3 py-1 bg-white/5 rounded-md text-sm"
                        >
                          Export
                        </button>
                        <button
                          onClick={() => markAsUnread(thread.id)}
                          className="px-3 py-1 bg-white/5 rounded-md text-sm"
                        >
                          Mark Unread
                        </button>
                        <button
                          onClick={() => deleteThread(thread.id)}
                          className="px-3 py-1 bg-red-600 rounded-md text-sm"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 overflow-auto space-y-3 p-3 bg-transparent rounded-md border border-white/6">
                      {thread.messages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-3 rounded-lg ${
                            m.from === "teacher"
                              ? "bg-indigo-700/30 self-end text-right"
                              : "bg-white/5 self-start text-left"
                          }`}
                        >
                          <div className="text-xs text-gray-300">
                            {m.author} · {formatDate(m.at)}
                          </div>
                          <div className="mt-1">{m.text}</div>
                          {m.attachments?.length > 0 && (
                            <div className="mt-2">
                              {m.attachments.map((a, i) => (
                                <div
                                  key={i}
                                  className="text-xs text-gray-300 flex items-center gap-2"
                                >
                                  <FaDownload />{" "}
                                  <a
                                    href={a.url}
                                    onClick={(e) => e.preventDefault()}
                                    className="underline"
                                  >
                                    {a.name}
                                  </a>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 border-t border-white/10 pt-3">
                      <ReplyBox onSend={(text) => sendReply(thread.id, text)} />
                    </div>
                  </div>
                );
              })()}
          </div>
        </div>

        {/* Compose modal */}
        <Modal
          isOpen={showCompose}
          onClose={() => setShowCompose(false)}
          title="New Feedback / Message"
        >
          <form onSubmit={handleCompose} className="space-y-4">
            <div>
              <label className="text-sm text-gray-300 block mb-1">
                To (Parent name)
              </label>
              <input
                name="toName"
                placeholder="e.g. Mrs. Khan (Parent of Ali)"
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1">
                Subject
              </label>
              <input
                name="subject"
                placeholder="Subject"
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Your message..."
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
                required
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowCompose(false)}
                className="px-4 py-2 bg-gray-600 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 rounded-lg"
              >
                Send
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
}

// small inline component for reply box
function ReplyBox({ onSend }) {
  const [text, setText] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSend(text);
        setText("");
      }}
      className="flex gap-2 items-center"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a reply..."
        className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
      />
      <button type="submit" className="px-4 py-2 bg-indigo-600 rounded-lg">
        Reply
      </button>
    </form>
  );
}
