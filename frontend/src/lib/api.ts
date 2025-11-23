import { ProjectShowcase } from "@/types/project";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export async function getFeaturedProjects(): Promise<ProjectShowcase[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/showcase/featured`, {
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        return response.json();
    } catch (error) {
        console.error("Error fetching featured projects:", error);
        return [];
    }
}

export async function getAllProjects(): Promise<ProjectShowcase[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/showcase`, {
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        return response.json();
    } catch (error) {
        console.error("Error fetching all projects:", error);
        return [];
    }
}
