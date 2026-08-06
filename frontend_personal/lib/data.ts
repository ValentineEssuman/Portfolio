/**
 * Static content for the site. Homepage sections show a preview slice;
 * the /projects and /updates pages render the full lists from the same
 * source so the two never drift out of sync.
 */

export interface ResearchProject {
  id: number
  title: string
  link?: string
  image: string
  published: boolean
  tags: string[]
}

export interface SoftwareProject {
  id: number
  title: string
  link?: string
  image: string
  published?: boolean
  tags: string[]
}

export interface UpdateEntry {
  id: number
  date: string
  description: string
  category: string
}

export const researchProjects: ResearchProject[] = [
  {
    id: 1,
    title:
      "Beyond Physical Chaos: Forecasting Of Chaotic Timeseries From The Swinging Sticks Kinetic Sculpture",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/sticks_motion.gif",
    published: false,
    tags: ["Dynamical Systems", "Computer Vision"],
  },
  {
    id: 2,
    title: "Model Predictive Control for Dynamic Optimization of Quadruped",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/mpc.jpg",
    published: true,
    tags: ["MPC", "Optimization", "Control Systems", "Robotics"],
  },
  {
    id: 3,
    title:
      "Discovery of Dynamics of The Swinging Sticks Kinetic System using Data Driven Modeling DMD and SINDy",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/discovery-dynamics.png",
    published: false,
    tags: ["Dynamic Mode Decomposition", "SINDy", "Data-Driven Modelling"],
  },
  {
    id: 4,
    title: "Building Management System for Smart Building",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/industrial_automation.jpg",
    published: false,
    tags: ["Industrial IoT", "SCADA", "Automation"],
  },
]

export const softwareProjects: SoftwareProject[] = [
  {
    id: 1,
    title: "Building Management System for Smart Building",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/industrial_automation.jpg",
    published: false,
    tags: ["Industrial IoT", "SCADA", "Automation"],
  },
  {
    id: 2,
    title: "Electric Vehicle Charging Infrastructure with IoT Based Three-way Automatic Switch",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/charged-africa.png",
    tags: ["Computer Vision", "IoT"],
  }
]

export const updates: UpdateEntry[] = [
  {
    id: 1,
    date: "August 2026",
    description:
      "Started CS Ph.D at Brown University advised by Prof. George Konidaris (The Intelligent Robot Lab)",
    category: "Brown University",
  },
  {
    id: 2,
    date: "March 2026",
    description:
      "SIAM Journal on Applied Dynamical Systems: The Swinging Sticks Kinetic Sculpture, A Novel Approach to Discovering Dynamics from Chaos, for Learning and Control",
    category: "SIAM Journal on Applied Dynamical Systems",
  },
  {
    id: 3,
    date: "August 2025",
    description: "Detecting and Addressing Model Structure Error In Forecasting For Model Predictive Control",
    category: "Virginia Tech",
  },
  {
    id: 4,
    date: "August 2019",
    description: "Electric Vehicle Charging Station with Three-Way Automatic Switch (BSc Thesis)",
    category: "Ashesi University",
  },
]
