export const doLogin = (data, next) => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
  localStorage.setItem("email", data.email);
  localStorage.setItem("name", data.name);
  next();
};

export const isLoggedIn = () => {
  return localStorage.getItem("token") !== null;
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("email");
  localStorage.removeItem("role");
};

export const getCurrentUserEmail = () => {
  return localStorage.getItem("email");
};
export const getCurrentUserName = () => {
  return localStorage.getItem("name");
};

export const getCurrentUserRole = () => {
  return localStorage.getItem("role");
};
export const isAdmin = () => {
  return localStorage.getItem("role") === "ADMIN";
};

export const isServiceProvider = () => {
  return localStorage.getItem("role") === "SERVICE_PROVIDER";
};
export const isUser = () => {
  return localStorage.getItem("role") === "USER";
};

// auth.js
export const doLogout = (next) => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("email");

  // Optional: clear all localStorage if needed
  localStorage.clear();

  // Run any callback after logout
  if (typeof next === "function") {
    next();
  }
};

