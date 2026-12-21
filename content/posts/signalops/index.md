---
order: 1
title: "SignalOps — Incident Management Platform"
description: "An incident management platform that transforms external alerts into actionable incidents. I built SignalOps to help engineers monitor events in real time, manage incident lifecycles, maintain audit trails, and track operational metrics."
slug: "/pensieve/signalops/"
tags: ["Personal project"]
draft: false
---

### Overview

SignalOps is an incident management platform that helps engineering teams turn external system alerts into actionable incidents and manage them throughout their lifecycle.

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
- Spring Security
- PostgreSQL
- Next.js
- TypeScript
- WebSockets
- Docker
- AWS Amplify
- AWS ECS Fargate
- AWS ECR
- AWS RDS
- GitHub Actions

### Links

Backend: https://github.com/ayman-awal/signalops-backend

Frontend: https://github.com/ayman-awal/signalops-frontend

[Back to the portfolio](/#projects)
