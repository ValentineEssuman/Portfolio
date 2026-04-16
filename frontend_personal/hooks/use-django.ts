import useSWR from "swr"
import type {
  ResearchProject,
  SoftwareProject,
  Update,
  Profile,
  SocialProject,
} from "@/lib/api"

/**
 * Generic JSON fetcher used by SWR.
 * Calls the /api/proxy/... route that forwards to Django.
 */
const fetcher = async <T>(url: string): Promise<T> => {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Fetch error ${res.status}`)
  return res.json() as Promise<T>
}

/** Fetch user profile from Django */
export function useProfile() {
  return useSWR<Profile>("/api/proxy/profile/", fetcher)
}

/** Fetch research projects from Django */
export function useResearchProjects() {
  return useSWR<ResearchProject[]>("/api/proxy/research-projects/", fetcher)
}

/** Fetch software projects from Django */
export function useSoftwareProjects() {
  return useSWR<SoftwareProject[]>("/api/proxy/software-projects/", fetcher)
}

/** Fetch recent updates from Django */
export function useUpdates() {
  return useSWR<Update[]>("/api/proxy/updates/", fetcher)
}

/** Fetch social projects from Django */
export function useSocialProjects() {
  return useSWR<SocialProject[]>("/api/proxy/social-projects/", fetcher)
}
