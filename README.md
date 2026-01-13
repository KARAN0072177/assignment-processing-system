# Assignment Processing System

A production-style **full-stack Next.js application** where students submit assignments and teachers review and grade them. The project is designed to demonstrate **real-world backend architecture**, **asynchronous processing**, and **AWS service integration** — not just CRUD screens.

This repository is intentionally built with **clear separation of concerns**, **event-driven design**, and **cloud-native patterns**, making it suitable for learning, interviews, and portfolio review.

---

## 🎯 Project Goals

* Demonstrate how modern web applications handle **file uploads at scale**
* Show **asynchronous background job processing** using queues
* Implement **event-driven notifications** instead of tightly coupled logic
* Use AWS services with **clear justification**, not just for buzzwords
* Build something that can be confidently **explained in interviews**

---

## 🧠 Core Concepts Demonstrated

* Role-based authentication (Student / Teacher)
* Secure file storage using cloud object storage
* Background job queues for long-running tasks
* Event-based notifications
* Monitoring and logging for production readiness

---

## 🧱 Tech Stack

### Frontend

* **Next.js (App Router)**
* React
* TypeScript

### Backend

* Next.js API Routes
* JWT-based authentication
* MongoDB

### Cloud & Infrastructure (AWS)

* **S3** – Assignment file storage
* **SQS** – Background job queue for assignment processing
* **SNS** – Event broadcasting (assignment submitted / graded)
* **SES** – Transactional emails
* **CloudWatch** – Logs, metrics, and error monitoring

---

## 👥 User Roles

### Student

* Register and log in
* Upload assignment files (PDF)
* View assignment status
* Receive email notifications

### Teacher

* View submitted assignments
* Download assignment files
* Grade assignments and add remarks
* Trigger notifications when grading is complete

---

## 🔄 High-Level System Flow

1. Student uploads assignment
2. File is stored in **AWS S3**
3. Assignment metadata is saved in **MongoDB**
4. A background job is pushed to **AWS SQS**
5. Worker processes the assignment asynchronously
6. Status updates are persisted
7. Events are published to **AWS SNS**
8. **AWS SES** sends notification emails
9. **CloudWatch** records logs and errors throughout the flow

This design ensures the system remains responsive and scalable.

---

## 📂 Project Structure (Simplified)

```
src/
  app/            # Next.js App Router
  api/            # Backend API routes
  lib/            # Utilities (DB, AWS clients, helpers)
  models/         # MongoDB models
  services/       # Business logic (queue, email, events)
```

---

## 🚫 What This Project Intentionally Avoids

* No Firebase shortcuts
* No fake microservices
* No unnecessary AWS services
* No synchronous file processing
* No tutorial-style abstractions

Every tool and pattern used here has a **clear reason**.

---

## 📌 Why This Project Matters

This is not just random CRUD operations. This project goes further by focusing on:

* **Asynchronous systems**
* **Scalable architecture**
* **Production-style error handling**
* **Cloud-native design decisions**

---

## 🚀 Getting Started (Coming Soon)

Setup instructions, environment variables, and local development steps will be added as the project evolves.

---

## 📄 License

This project is for educational and portfolio purposes.
