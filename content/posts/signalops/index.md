---
order: 1
title: "SignalOps — Incident Management Platform"
description: "An incident management platform that helps engineers detect, track, and resolve operational issues from a centralized dashboard. I built SignalOps with secure webhook ingestion, automated incident creation, real-time WebSocket notifications, incident lifecycle management, persistent audit trails, and operational analytics."
slug: "/pensieve/signalops/"
tags: ["Personal project"]
draft: false
---

### Overview

An incident management platform that helps engineers detect, track, and resolve operational issues from a centralized dashboard. I built SignalOps with secure webhook ingestion, automated incident creation, real-time WebSocket notifications, incident lifecycle management, persistent audit trails, and operational analytics.

### Architecture and implementation

I built SignalOps using a Spring Boot backend, a Next.js frontend, and PostgreSQL for persistent storage.

The backend handles incoming alerts through service-specific webhooks, verifies requests using HMAC-SHA256 signatures, and maintains incident records, activity logs, and comments.

The frontend communicates with the backend through REST APIs and WebSockets, providing real-time visibility into incidents and their resolution progress.

### Technical considerations

The application incorporates webhook authentication, lifecycle validation, persistent event storage, incident audit trails, and operational metrics.

It was deployed using AWS Amplify, ECS Fargate, ECR, and RDS, with Docker and GitHub Actions supporting the build and deployment process.

### Ongoing development

SignalOps has become an opportunity for me to deepen my understanding of backend architecture, cloud infrastructure, deployment automation, and production system design.

### Technologies

- Java
- Spring Boot
- PostgreSQL
- Next.js
- TypeScript
- WebSockets
- Docker
- GitHub Actions

### Links

[Live demo](https://signalopsapp.com/)

Backend: https://github.com/ayman-awal/signalops-backend

Frontend: https://github.com/ayman-awal/signalops-frontend

[Back to the portfolio](/#projects)
