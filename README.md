# 🚚 Courier Tracking System

A real-time parcel booking and delivery tracking platform with role-based access (Admin, Agent, Customer).

---

## 🔧 Tech Stack

| Layer        | Tech Stack              |
|--------------|--------------------------|
| Frontend     | React.js, Axios, Socket.IO-client, Leaflet.js |
| Backend      | Node.js, Express.js, MongoDB, JWT, Socket.IO |
| Real-Time    | WebSockets (Socket.IO)   |
| Maps         | Leaflet.js + OpenStreetMap |
| Report Export| CSV Download             |

---

## ✅ Features

### 👤 Customer
- Register / Login
- Book Parcel Pickup
- Track Parcel on Map (real-time)
- View Parcel History

### 🧍 Agent
- View Assigned Parcels
- Update Status: Picked Up → In Transit → Delivered/Failed
- View live parcel location

### 👨‍💼 Admin
- Dashboard with analytics
- Assign Agent to Parcels
- View All Users and Parcels
- Export Reports (CSV)
- Live Map Tracking (Admin view)

---

## 📦 Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/courier-tracking-system.git
cd courier-tracking-system
