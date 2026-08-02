import { createRoom } from "../../api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';
import { useModal } from "../../hooks/useModal";
import { Lock, Globe, Disc, Users, X } from "lucide-react";

const CreateRoom = ({ onClose, modalId }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { closeModal } = useModal();
  const [formData, setFormData] = useState({
    name: "",
    topic: "",
    type: "public",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const backendUrl =
    import.meta.env.REACT_APP_BACKEND_URL || "http://localhost:5002";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      type,
      password: type === "private" ? prev.password : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${backendUrl}/api/rooms`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        closeModal(modalId);
        navigate(`/room/${data.room._id}`);
      } else {
        setError(data.message || "Failed to create room");
      }
    } catch (error) {
      setError("Error creating room");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-muted-background flex items-center justify-center">
      <div className="card-glass w-full max-w-2xl p-8 animate-fade-in relative">
        <button
          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-muted transition"
          onClick={onClose}
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
        <div className="mb-7">
          <h2 className="text-xl font-heading text-foreground">Create Room</h2>
          <p className="text-sm text-muted-foreground">
            Start a new focused session and invite others.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs text-muted-foreground"> Room Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Room name"
              className="px-3 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-primary/50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs text-muted-foreground">Topic</label>
            <input
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              placeholder="e.g., DSA Grind"
              className="px-3 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-primary/50"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-xs text-muted-foreground">Room Type</label>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("public")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border text-sm transition-all ${
                  formData.type === "public"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:bg-muted"
                }`}
              >
                <Globe className="w-4 h-4" />
                Public
              </button>

              <button
                type="button"
                onClick={() => handleTypeChange("private")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border text-sm transition-all ${
                  formData.type === "private"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:bg-muted"
                }`}
              >
                <Lock className="w-4 h-4" />
                Private
              </button>

              <button
                type="button"
                onClick={() => handleTypeChange("personal")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border text-sm transition-all ${
                  formData.type === "personal"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:bg-muted"
                }`}
              >
                <Disc className="w-4 h-4" />
                Personal
              </button>
            </div>
          </div>

          {formData.type === "private" && (
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground">Password</label>

              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Room password"
                className="px-3 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 rounded-xl border border-border bg-card text-sm text-foreground hover:bg-muted transition"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm flex items-center gap-2 hover:scale-[1.02] transition"
            >
              <Users className="w-4 h-4" />
              Create Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRoom;
