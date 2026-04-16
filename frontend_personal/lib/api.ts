/**
 * Django REST API client
 *
 * This module provides typed helper functions for communicating with
 * your Django backend.  Point NEXT_PUBLIC_DJANGO_API_URL at your
 * running Django server (e.g. http://localhost:8000/api).
 *
 * All fetch helpers run on the *server* via Next.js route handlers
 * or RSC so that the Django URL never leaks to the browser.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ResearchProject {
  id: number
  title: string
  image: string
  published: boolean
  tags: string[]
}

export interface SoftwareProject {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
}

export interface Update {
  id: number
  date: string
  description: string
  category: string
}

export interface SocialProject {
  id: number
  title: string
  description: string
  image: string
}

export interface Profile {
  name: string
  title: string
  bio: string
  about_paragraphs: string[]
  github_url: string
  linkedin_url: string
  email: string
}

// ---------------------------------------------------------------------------
// Base client
// ---------------------------------------------------------------------------

const BASE_URL =
  process.env.NEXT_PUBLIC_DJANGO_API_URL ?? "http://localhost:8000/api"

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${BASE_URL}${path}`

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
    // Revalidate every 60 seconds by default (ISR-like behaviour)
    next: { revalidate: 60, ...((options as Record<string, unknown>)?.next as object) },
  })

  if (!res.ok) {
    throw new Error(`Django API error ${res.status}: ${res.statusText}`)
  }

  return res.json() as Promise<T>
}

// ---------------------------------------------------------------------------
// Endpoints
// ---------------------------------------------------------------------------

/** Fetch the user profile / about information */
export function getProfile() {
  return apiFetch<Profile>("/profile/")
}

/** Fetch all research projects */
export function getResearchProjects() {
  return apiFetch<ResearchProject[]>("/research-projects/")
}

/** Fetch all software development projects */
export function getSoftwareProjects() {
  return apiFetch<SoftwareProject[]>("/software-projects/")
}

/** Fetch recent updates / timeline entries */
export function getUpdates() {
  return apiFetch<Update[]>("/updates/")
}

/** Fetch social / community projects */
export function getSocialProjects() {
  return apiFetch<SocialProject[]>("/social-projects/")
}
