# Keep Dishes Going — Frontend

React frontend for a full-stack food ordering platform.

## Tech Stack
- React + TypeScript
- React Query — async state management
- React Hook Form — form handling
- Keycloak — OAuth2 authentication
- Material UI
- Vite

## Features
- Owner dashboard — manage dishes, drafts, scheduling, orders
- Customer flow — browse restaurants, filter dishes, basket, checkout, order tracking
- Map and list view for restaurant discovery
- Real-time order status updates via polling
- Customers can order without signing up

## Related
Backend repo: https://github.com/LepiDeveloper/java-food-ordering-platform.git 

# Frontend Components & Hooks Overview

This document highlights the major components, hooks, and domain concepts used in the **Keep Dishes Going** frontend application.

---

## Components

### **RestaurantCreateForm**
A form component for restaurant owners to create a new restaurant.  
Includes fields for:
- Name
- Address
- Cuisine type
- Opening hours
- Default preparation time

---

### **BasketButton**
A button component showing the current count of items in the customer's basket/cart,  
with an icon and navigation to the basket view.

---

### **BasketSummary**
Displays the contents of the customer's basket.  
Features include:
- Update or remove items
- Clear the basket
- Proceed to checkout

---

### **DishCard**
Displays information about a single dish:
- Name, description, price, tags, and picture
- Owner controls for editing, publishing/unpublishing
- Customer control to add the dish to the basket

---

### **DishFormDialog**
A dialog form for creating or editing a dish.  
Includes inputs for:
- Name
- Type (starter, main, dessert)
- Food tags (lactose-free, vegan, etc.)
- Description
- Price
- Picture URL

---

### **ActiveOrderCard**
Displays order details for kitchen staff or restaurant owners,  
with status labels and buttons to update the order status  
(e.g., Accepted, Preparing, Ready for Pickup).

---

### **PendingOrderCard**
Shows orders awaiting acceptance or rejection,  
including a countdown timer for the 5-minute decision window  
and a dialog to provide a rejection reason.

---

### **LoginPage**
The landing page presenting options to continue as a **Customer** or **Owner**,  
with authentication handled through **Keycloak**.

---

### **OwnerDashboardPage**
Dashboard for restaurant owners that displays:
- Restaurant info
- Dish list and pending changes
- Actions such as creating dishes or scheduling updates

---

### **CustomerDashboardPage**
Dashboard for customers to explore restaurants either:
- As a list of cards, or
- On a map view

Includes filters and sorting options by cuisine, price, distance, and delivery time.

---

### **RoleSelectionPage**
The initial landing page offering a choice to continue as a **Customer** or **Restaurant Owner**.

---

## ⚙️ Custom React Hooks

### **useBasket**
Manages the customer's basket state, including:
- Adding, updating, and removing items
- Fetching basket data
- Performing checkout

---

### **useDishes**
Fetches dishes belonging to a restaurant and supports:
- Create, edit, publish/unpublish operations
- Marking dishes as out of stock or back in stock

---

### **useOrders**
Manages fetching and updating orders for a restaurant.  
Includes mutations to:
- Accept or reject orders
- Update order statuses

---

### **useCreateRestaurant**
Performs the restaurant creation mutation with relevant form data.  
Used in conjunction with `RestaurantCreateForm`.

---

## 🍴 Domain Constants

### **CUISINETYPES**
Predefined list of cuisine types (e.g., Italian, French, Japanese)  
used in restaurant forms for selection.

### **DISHTYPES**
Predefined dish categories such as:
- Starter
- Main Course
- Dessert

### **FOODTAGS**
Tags to describe dietary properties of dishes, including:
- Lactose-free
- Gluten-free
- Vegan
- Vegetarian

---

## Order Statuses

The lifecycle of an order:
`PENDING → ACCEPTED → REJECTED → PREPARING → READY_FOR_PICKUP → PICKED_UP → DELIVERED → CANCELLED`

---

## Keycloak Integration

Used for **authentication and authorization**,  
managing tokens and user sessions in the frontend.

