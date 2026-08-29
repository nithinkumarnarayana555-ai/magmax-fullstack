# MAGMAX Full-Stack Content Platform

A content-driven full-stack web application built using **Django CMS, Django REST Framework, Next.js, React, TypeScript, and Tailwind CSS**.

The project demonstrates how a modern Next.js frontend can consume content managed through a Django/Django CMS backend using REST APIs.

---

## Project Overview

The application provides a modern, responsive content platform where administrators can manage website content and articles through Django Admin/Django CMS.

The Next.js frontend consumes the backend REST APIs and renders the content in a responsive and SEO-friendly interface.

### Architecture

```text
┌─────────────────────────────┐
│        Django CMS           │
│                             │
│  Pages / Content / Images   │
│  Articles / Categories      │
└──────────────┬──────────────┘
               │
               │ REST API
               ▼
┌─────────────────────────────┐
│   Django REST Framework     │
│                             │
│  Articles API               │
│  Categories API             │
│  CMS Content API            │
└──────────────┬──────────────┘
               │
               │ HTTP / JSON
               ▼
┌─────────────────────────────┐
│       Next.js Frontend      │
│                             │
│  Homepage                   │
│  Articles                   │
│  Article Details            │
│  Search / Filtering         │
│  Pagination                 │
└─────────────────────────────┘