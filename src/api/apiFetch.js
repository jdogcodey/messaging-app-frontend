let onUnauthorizedHandler = () => {
  window.location.assign("/login");
};

export function setOnUnauthorized(handler) {
  onUnauthorizedHandler = handler;
}

export async function apiFetch(url, options = {}) {
  const token = localStorage.getItem("token");
  const headers = new Headers(options.headers || {});

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem("token");
    onUnauthorizedHandler();
  }

  return response;
}
