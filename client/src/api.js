const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3010";

async function request(endpoint, options = {}) {
  const { method = "GET", body, headers = {}, ...customConfig } = options;

  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    ...customConfig,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (response.ok) {
      return data;
    }

    throw new Error(data.message);
  } catch (err) {
    return Promise.reject(err.message || "Something went wrong");
  }
}

export const api = {
  getUsers: () => request("/users"),
  getUserById: (id) =>
    request(`/users/${id}`, { headers: { authorization: "secret-token" } }),
  createUser: (user) => request("/users", { method: "POST", body: user }),
  updateUser: (user) => request("/users", { method: "PUT", body: user }),
  deleteUser: (id) => request(`/users/${id}`, { method: "DELETE" }),
};
