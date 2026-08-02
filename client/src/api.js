export const API_BASE = "/api";

export const createRoom = async (token, data) => {
  const res = await fetch(`${API_BASE}/rooms/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const joinRoom = async (token, joinCode) => {
  const res = await fetch(`${API_BASE}/rooms/join`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ joinCode })
  });

  return res.json();
};