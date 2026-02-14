import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Plus, Trash2, ArrowLeft, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";

interface CodeEntry {
  code: string;
  recipient_name: string;
  message: string;
  type: "private" | "community";
}

const ADMIN_PASSWORD = "heartkey2026";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const [code, setCode] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"private" | "community">("private");
  
  const [allCodes, setAllCodes] = useState<CodeEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all codes on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchCodes();
    }
  }, [isAuthenticated]);

  const fetchCodes = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/codes");
      const data = await res.json();
      setAllCodes(data);
    } catch (err) {
      setError("Failed to load codes");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleAddEntry = async () => {
    if (!code.trim() || !recipientName.trim() || !message.trim()) return;

    const newEntry: CodeEntry = {
      code: code.trim().toUpperCase(),
      recipient_name: recipientName.trim(),
      message: message.trim(),
      type,
    };

    setIsSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error || "Failed to save");
        return;
      }

      setAllCodes([...allCodes, newEntry]);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
      
      // Clear form
      setCode("");
      setRecipientName("");
      setMessage("");
      setType("private");
    } catch (err) {
      setError("Failed to save code");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEntry = async (codeToDelete: string) => {
    try {
      const res = await fetch("/api/codes", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeToDelete }),
      });
      
      if (res.ok) {
        setAllCodes(allCodes.filter((c) => c.code !== codeToDelete));
      }
    } catch (err) {
      setError("Failed to delete");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="lovecode-gradient-bg min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card w-[90%] max-w-[400px] p-8 text-center"
        >
          <h1 className="font-display text-3xl font-light text-foreground mb-6">
            Admin Access
          </h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            placeholder="Enter admin password"
            className="glow-input w-full px-4 py-3 text-foreground placeholder:text-muted-foreground mb-4"
          />
          {passwordError && (
            <p className="text-error-soft text-sm mb-4">Incorrect password</p>
          )}
          <button
            onClick={handleLogin}
            className="btn-unlock w-full py-3 cursor-pointer"
          >
            Enter
          </button>
          <Link
            to="/"
            className="text-xs text-muted-foreground hover:text-foreground mt-4 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" /> Back to home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="lovecode-gradient-bg min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-8 mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-display text-2xl md:text-3xl font-light text-foreground">
              Add Love Codes
            </h1>
            <Link
              to="/"
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
          </div>

          <div className="grid gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Code (e.g., LOVEYOU123)
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="YOURCODE"
                  className="glow-input w-full px-4 py-2.5 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Their Name"
                  className="glow-input w-full px-4 py-2.5 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-1 block">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt message here..."
                rows={6}
                className="glow-input w-full px-4 py-2.5 text-foreground placeholder:text-muted-foreground resize-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-xs text-muted-foreground">Type:</label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={type === "private"}
                  onChange={() => setType("private")}
                  className="accent-primary"
                />
                <span className="text-sm text-foreground">Private</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={type === "community"}
                  onChange={() => setType("community")}
                  className="accent-primary"
                />
                <span className="text-sm text-foreground">Community</span>
              </label>
            </div>

            <button
              onClick={handleAddEntry}
              disabled={!code.trim() || !recipientName.trim() || !message.trim() || isSaving}
              className="btn-unlock py-3 flex items-center justify-center gap-2 cursor-pointer"
            >
              {saveSuccess ? (
                <><Check className="w-4 h-4" /> Saved to codes.json!</>
              ) : isSaving ? (
                "Saving..."
              ) : (
                <><Plus className="w-4 h-4" /> Add Code</>
              )}
            </button>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
          </div>
        </motion.div>

        {/* All Codes Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 md:p-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl text-foreground">
              All Codes ({allCodes.length})
            </h2>
            <button
              onClick={fetchCodes}
              disabled={isLoading}
              className="text-sm text-primary hover:text-primary/80 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} /> Refresh
            </button>
          </div>

          {isLoading ? (
            <p className="text-muted-foreground text-center py-8">Loading...</p>
          ) : allCodes.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No codes yet. Add your first one above!</p>
          ) : (
            <div className="space-y-3">
              {allCodes.map((entry) => (
                <div
                  key={entry.code}
                  className="bg-black/20 rounded-lg p-4 flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-primary font-mono text-sm">
                        {entry.code}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({entry.type})
                      </span>
                    </div>
                    <p className="text-foreground text-sm font-medium">
                      {entry.recipient_name}
                    </p>
                    <p className="text-muted-foreground text-xs line-clamp-2">
                      {entry.message.substring(0, 100)}...
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteEntry(entry.code)}
                    className="text-muted-foreground hover:text-red-400 cursor-pointer p-1"
                    title="Delete code"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default Admin;
