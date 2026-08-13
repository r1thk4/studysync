const getInitials = (name) => {
  return name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const formatParticipant = ({ user, role = "member", status = "active" }) => {
  const name =
    [user?.Fname, user?.Lname].filter(Boolean).join(" ") ||
    user?.username ||
    "Unknown User";

  return {
    id: user._id.toString(),
    name,
    initials: getInitials(name),
    status,
    role,
  };
};

module.exports = {
  formatParticipant,
};