// src/pages/panels/Parent/ParentFeedback.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Modal from "../../../components/common/Modal";
import { FaPaperPlane, FaReply, FaSearch, FaDownload } from "react-icons/fa";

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

export default function ParentFeedback() {
  const navigate = useNavigate();
  const [parent, setParent] = useState(null);
  const [threads, setThreads] = useState([]);
  const [query, setQuery] = useState("");
  const [openThread, setOpenThread] = useState(null);
  const [showCompose, setShowCompose] = useState(false);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "parent") {
      navigate("/login");
      return;
    }
    setParent(logged);

    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        setThreads(JSON.parse(raw));
        return;
      } catch {}
    }
    setThreads([]);
  }, [navigate]);

  const persist = (next) => {
    setThreads(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
  };

  const myThreads = useMemo(() => {
    if (!parent) return [];
    return threads.filter(
      (t) =>
        t.participant?.id === parent.id ||
        t.participant?.name
          ?.toLowerCase()
          .includes(parent.name?.toLowerCase() ?? "")
    );
  }, [threads, parent]);

  const searchFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return myThreads;
    return myThreads.filter(
      (t) =>
        t.subject.toLowerCase().includes(q) ||
        t.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  }, [myThreads, query]);

  const open = (thread) => {
    setOpenThread(thread.id);
    const updated = threads.map((t) =>
      t.id === thread.id ? { ...t, unread: false } : t
    );
    persist(updated);
  };

  const sendMessage = (threadId, text) => {
    if (!text?.trim()) return;
    const msg = {
      id: `m_${Date.now()}`,
      from: "parent",
      author: parent.name,
      text,
      at: nowIso(),
      attachments: [],
    };
    const updated = threads.map((t) =>
      t.id === threadId
        ? { ...t, messages: [...t.messages, msg], unread: true }
        : t
    );
    persist(updated);
  };

  const createThread = (subject, messageText) => {
    const thread = {
      id: `t_${Date.now()}`,
      subject,
      participant: { id: parent.id, name: parent.name },
      createdAt: nowIso(),
      unread: false,
      messages: [
        {
          id: `m_${Date.now()}_0`,
          from: "parent",
          author: parent.name,
          text: messageText,
          at: nowIso(),
          attachments: [],
        },
      ],
    };
    const next = [thread, ...threads];
    persist(next);
    setShowCompose(false);
    setOpenThread(thread.id);
  };

  const handleCompose = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    createThread(fd.get("subject"), fd.get("message"));
  };

  return (
    <DashboardLayout user={parent}>
      <div className="relative w-full min-h-screen p-6 text-white">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">✉️ Parent Feedback</h1>
            <p className="text-sm text-gray-300">
              Send messages to teachers and view replies.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-white/6 border border-white/10 rounded-xl px-3 py-2 gap-2 w-[360px]">
              <FaSearch className="text-gray-300" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your messages..."
                className="bg-transparent outline-none text-sm w-full"
              />
            </div>

            <button
              onClick={() => setShowCompose(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl hover:bg-indigo-700"
            >
              <FaPaperPlane /> New Message
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar Thread List */}
          <div className="col-span-1 bg-white/6 border border-white/10 rounded-2xl overflow-auto max-h-[60vh]">
            {searchFiltered.length === 0 && (
              <div className="p-4 text-gray-400">
                No conversations yet. Start by sending a message.
              </div>
            )}
            {searchFiltered.map((t) => (
              <motion.div
                key={t.id}
                whileHover={{ scale: 1.01 }}
                className={`p-4 border-b border-white/8 cursor-pointer ${
                  t.unread ? "bg-white/5" : ""
                }`}
                onClick={() => open(t)}
              >
                <div className="font-semibold">{t.subject}</div>
                <div className="text-xs text-gray-300">
                  {formatDate(t.createdAt)}
                </div>
                <div className="text-xs text-gray-400 mt-2 line-clamp-2">
                  {t.messages[t.messages.length - 1]?.text}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message View */}
          <div className="col-span-2 bg-white/6 border border-white/10 rounded-2xl p-4 shadow-lg">
            {!openThread && (
              <div className="text-gray-400 p-12">
                Select a conversation to view messages, or create a new one.
              </div>
            )}

            {openThread &&
              (() => {
                const thread = threads.find((x) => x.id === openThread);
                if (!thread)
                  return <div className="text-gray-400">Thread not found.</div>;
                return (
                  <div className="flex flex-col h-[60vh]">
                    <div className="flex items-center justify-between mb-3">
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
                          onClick={() => alert("📥 Export coming soon")}
                          className="px-3 py-1 bg-white/5 rounded-md text-sm"
                        >
                          Export
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 overflow-auto space-y-3 p-3 bg-transparent rounded-md border border-white/6">
                      {thread.messages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-3 rounded-lg ${
                            m.from === "parent"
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
                      <ParentReplyBox
                        onSend={(text) => sendMessage(thread.id, text)}
                      />
                    </div>
                  </div>
                );
              })()}
          </div>
        </div>

        {/* Compose Modal */}
        <Modal
          isOpen={showCompose}
          onClose={() => setShowCompose(false)}
          title="Send Message to Teacher"
        >
          <form onSubmit={handleCompose} className="space-y-4">
            <div>
              <label className="text-sm text-gray-300 block mb-1">
                Subject
              </label>
              <input
                name="subject"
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

function ParentReplyBox({ onSend }) {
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
        placeholder="Write a message..."
        className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
      />
      <button type="submit" className="px-4 py-2 bg-indigo-600 rounded-lg">
        Send
      </button>
    </form>
  );
}
