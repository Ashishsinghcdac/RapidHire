import { myAxios } from "./helper";
export const signUP = (user) => {
  return myAxios.post("/auth/register", user).then((response) => {
    return response.data; // ✅ return the data
  });
};

// helper.js
export const getAllServices = () => {
  return myAxios.get("/auth/services").then((res) => res.data);
};


export const loginUser = (loginData) => {
  return myAxios.post("/auth/login", loginData).then((res) => res.data);
};

export const getAllUsers = () => {
  return myAxios.get("/admin/users").then((res) => res.data);
}

export const deleteUser = (id) => {
  return myAxios.delete(`/admin/users/${id}`).then((res) => res.data);
}

export const getAllServices1 = () => {
  return myAxios.get("/admin/services").then((res) => res.data);
}

export const insertService = (service) => {
  return myAxios.post("/admin/services", service).then((res) => res.data);
}

export const deleteService = (id) => {
  return myAxios.delete(`/admin/services/${id}`).then((res) => res.data);
}

export const updateService = (id, service) => {
  return myAxios.put(`/admin/services/${id}`, service).then((res) => res.data);
}

export const getAllBookings = () => {
  return myAxios.get("/admin/bookings").then((res) => res.data);
}

export const updateBookingStatus = (bookingId, status) => {
  return myAxios.put("/booking/update-status", {
    bookingId,
    status,
  }).then((res) => res.data);
};

export const getAllRatings = () => {
  return myAxios.get("/admin/ratings").then((res) => res.data);
}

export const getAllBookingByServiceProvider = () => {
  return myAxios.get("/sp/my-bookings").then((res) => res.data);
}

export const getMyRatings = () => {
  return myAxios.get("/sp/my-rating").then((res) => res.data);
}

export const getWalletBalance = () => {
  return myAxios.get("/wallet/balance").then((res) => res.data);
}

export const getAllSPAndRatings = () => {
  return myAxios.get("/auth/sp-ratings").then((res) => res.data);
}

export const bookService = (serviceProviderId) => {
  return myAxios.post("/booking",{serviceProviderId}).then((res) => res.data);
}

export const getMyBookings = () => {
  return myAxios.get("/user/my-bookings").then((res) => res.data);
}

export const submitRating = (ratingData) => {
  return myAxios.post("/rating/submit-rating", ratingData).then((res) => res.data);
}

export const getTransactionHistory = () => {
  return myAxios.get("/wallet/transactions").then((res) => res.data);
}