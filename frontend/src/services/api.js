


const API = "http://localhost:5000/api";

export const getProducts = () =>
  fetch(`${API}/products`).then(res => res.json());

export const getReports = () =>
  fetch(`${API}/reports`).then(res => res.json());

export const getProposals = () =>
  fetch(`${API}/proposals`).then(res => res.json());

// export const sendSupportMessage = () =>
//   fetch(`${API}/support`).then(res => res.json());
export const sendSupportMessage = async (message) => {

  const res = await fetch("http://localhost:5000/api/support/message", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  });

  const data = await res.json();

  return data;

};

export const getDashboard = () =>
  fetch(`${API}/dashboard`).then(res => res.json());

export const getActivities = () =>
  fetch(`${API}/activity`).then(res => res.json());



export const createProposal = (data) =>
  fetch(`${API}/proposals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then(res => res.json());  



export const createProduct = async (product) => {
  const res = await fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });

  return res.json();
};

  export const addActivity = async (data) => {
  const response = await fetch(`${API}/activity`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return response.json();
};