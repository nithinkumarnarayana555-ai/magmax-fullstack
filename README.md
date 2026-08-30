# MAGMAX Full-Stack Content Platform

A content-driven full-stack web application built using **Django CMS, Django REST Framework, Next.js, React, TypeScript, PostgreSQL, and Tailwind CSS**.

The project demonstrates how a modern Next.js frontend consumes content managed through a Django/Django CMS backend using REST APIs.

---

## Project Overview

MAGMAX is a content-driven web application where administrators can manage website content, articles, categories, and media through the Django admin/CMS.

The Next.js frontend consumes the REST APIs provided by Django and renders the content in a responsive and SEO-friendly interface.

### Key Features

- Django CMS-based content management
- Django REST Framework APIs
- Article management
- Category management
- Publish/unpublish articles
- Image/media management
- Next.js and React frontend
- Responsive UI using Tailwind CSS
- Article listing and detail pages
- Search and filtering
- Pagination
- PostgreSQL production database
- Environment-based configuration
- Production deployment using Render and Vercel

---

## Technology Stack

### Backend

- Python
- Django
- Django CMS
- Django REST Framework
- PostgreSQL
- django-environ
- WhiteNoise
- Gunicorn

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Deployment

- Backend: Render
- Frontend: Vercel
- Database: PostgreSQL
- Source Control: GitHub

---

## Architecture

```text
                MAGMAX Full-Stack Application

                         Next.js
                      React Frontend
                           |
                           | HTTP / JSON
                           v
                 Django REST Framework
                           |
             +-------------+-------------+
             |                           |
             v                           v
        Django CMS                  PostgreSQL
             |
       Articles / Categories
       Pages / Content
       Images / Media