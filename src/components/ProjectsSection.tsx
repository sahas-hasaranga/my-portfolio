"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";

import smartContainer1 from "../../public/projects/smart-container-box/1.jpg";
import smartContainer2 from "../../public/projects/smart-container-box/2.jpg";
import smartContainer3 from "../../public/projects/smart-container-box/3.jpg";
import smartContainer4 from "../../public/projects/smart-container-box/4.jpg";

import smartGadget1 from "../../public/projects/smart-gadget-marketplace/1.png";
import smartGadget2 from "../../public/projects/smart-gadget-marketplace/2.png";
import smartGadget3 from "../../public/projects/smart-gadget-marketplace/3.png";
import smartGadget4 from "../../public/projects/smart-gadget-marketplace/4.png";

import ecoWaste1 from "../../public/projects/eco-smart-waste/1.png";
import ecoWaste2 from "../../public/projects/eco-smart-waste/2.png";
import ecoWaste3 from "../../public/projects/eco-smart-waste/3.png";

import pawPalace1 from "../../public/projects/pawpalace-pet-shop/1.png";
import pawPalace2 from "../../public/projects/pawpalace-pet-shop/2.png";
import pawPalace3 from "../../public/projects/pawpalace-pet-shop/3.png";
import pawPalace4 from "../../public/projects/pawpalace-pet-shop/4.png";

import pharmaGo1 from "../../public/projects/pharmago-app.jpg";

import alResults1 from "../../public/projects/al-results-analysis/1.png";

import customerChurn1 from "../../public/projects/customer-churn-prediction/1.png";
import customerChurn2 from "../../public/projects/customer-churn-prediction/2.png";
import customerChurn3 from "../../public/projects/customer-churn-prediction/3.png";

import petalioMobileCover from "../../public/projects/petalio-blossom-mobile/0.jpg";
import petalioMobile1 from "../../public/projects/petalio-blossom-mobile/1.jpg";
import petalioMobile2 from "../../public/projects/petalio-blossom-mobile/2.jpg";
import petalioMobile3 from "../../public/projects/petalio-blossom-mobile/3.jpg";
import petalioMobile4 from "../../public/projects/petalio-blossom-mobile/4.jpg";
import petalioMobile5 from "../../public/projects/petalio-blossom-mobile/5.jpg";

import petalioWeb1 from "../../public/projects/petalio-blossom-web/1.jpg";
import petalioWeb2 from "../../public/projects/petalio-blossom-web/2.jpg";
import petalioWeb3 from "../../public/projects/petalio-blossom-web/3.jpg";
import petalioWeb4 from "../../public/projects/petalio-blossom-web/4.jpg";

import quickshopCover from "../../public/projects/quickshop-ecommerce/0.jpg";
import quickshop1 from "../../public/projects/quickshop-ecommerce/1.jpg";
import quickshop2 from "../../public/projects/quickshop-ecommerce/2.jpg";
import quickshop3 from "../../public/projects/quickshop-ecommerce/3.jpg";
import quickshop4 from "../../public/projects/quickshop-ecommerce/4.jpg";
import quickshop5 from "../../public/projects/quickshop-ecommerce/5.jpg";
import quickshop6 from "../../public/projects/quickshop-ecommerce/6.jpg";
import quickshop7 from "../../public/projects/quickshop-ecommerce/7.jpg";

import healthcareDw1 from "../../public/projects/healthcare-data-warehouse/1.png";
import healthcareDw2 from "../../public/projects/healthcare-data-warehouse/2.png";
import healthcareDw3 from "../../public/projects/healthcare-data-warehouse/3.png";
import healthcareDw4 from "../../public/projects/healthcare-data-warehouse/4.png";

import nextgenPharmacy1 from "../../public/projects/nextgen-pharmacy/1.png";
import nextgenPharmacy2 from "../../public/projects/nextgen-pharmacy/2.png";
import nextgenPharmacy3 from "../../public/projects/nextgen-pharmacy/3.png";
import nextgenPharmacy4 from "../../public/projects/nextgen-pharmacy/4.png";

type FilterGroup = "All" | "Mobile App" | "Web & Systems" | "Data & ML";

interface Project {
  title: string;
  category: string;
  group: Exclude<FilterGroup, "All">;
  description: string;
  tags: string[];
  githubUrl: string;
  images: StaticImageData[];
}

const PROJECTS: Project[] = [
  {
    title: "Smart Container Box",
    category: "Mobile App",
    group: "Mobile App",
    description:
      "A professional Flutter mobile application for monitoring Smart Container Boxes with real-time telemetry, ESP32-CAM live streaming, and GPS tracking.",
    tags: ["Flutter", "Dart"],
    githubUrl:
      "https://github.com/sahas-hasaranga/Smart-Container-Box-Mobile-Application",
    images: [smartContainer1, smartContainer2, smartContainer3, smartContainer4],
  },
  {
    title: "Smart Gadget Marketplace",
    category: "Full-Stack Web",
    group: "Web & Systems",
    description:
      "A complete full-stack e-commerce marketplace platform for smart gadgets, built with React, Node.js, Express, and MongoDB.",
    tags: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/sahas-hasaranga/Smart-Gadget-Marketplace-",
    images: [smartGadget1, smartGadget2, smartGadget3, smartGadget4],
  },
  {
    title: "Eco Smart Waste System v2.0",
    category: "Enterprise System",
    group: "Web & Systems",
    description:
      "An Enterprise Urban Waste Management System powered by Advanced Data Structures (Max-Heap, AVL Tree, Dijkstra) built with Node.js and React.",
    tags: ["Data Structures", "React", "Node.js"],
    githubUrl: "https://github.com/sahas-hasaranga/-smart-waste-system-v2",
    images: [ecoWaste1, ecoWaste2, ecoWaste3],
  },
  {
    title: "PawPalace Pet Shop",
    category: "Management System",
    group: "Web & Systems",
    description:
      "PawPalace is a Pet Shop Management System built with PHP and MVC architecture. Developed as a final diploma project.",
    tags: ["PHP", "MVC", "MySQL"],
    githubUrl:
      "https://github.com/sahas-hasaranga/paw-palace-diploma-final-project",
    images: [pawPalace1, pawPalace2, pawPalace3, pawPalace4],
  },
  {
    title: "PharmaGo MAD Project",
    category: "Mobile App",
    group: "Mobile App",
    description:
      "Mobile Application Development coursework project - PharmaGo medicine ordering and delivery app built for Android.",
    tags: ["Java", "Android", "Firebase"],
    githubUrl: "https://github.com/Ramesha-Dasangi/PharmaGo-MAD-Project",
    images: [pharmaGo1],
  },
  {
    title: "A/L Results Analysis (2020)",
    category: "Data Analysis",
    group: "Data & ML",
    description:
      "Exploratory Data Analysis (EDA) and data profiling of the Sri Lankan G.C.E. Advanced Level 2020 examination results using Python and Pandas.",
    tags: ["Python", "Pandas", "Jupyter"],
    githubUrl:
      "https://github.com/sahas-hasaranga/Sri-Lanka-AL-results-2020-analysis",
    images: [alResults1],
  },
  {
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    group: "Data & ML",
    description:
      "An end-to-end Machine Learning web application (Python, Flask, React) to predict telecom customer churn. Features K-Means clustering and Logistic Regression.",
    tags: ["Python", "Flask", "React"],
    githubUrl: "https://github.com/sahas-hasaranga/Customer-Churn-Prediction",
    images: [customerChurn1, customerChurn2, customerChurn3],
  },
  {
    title: "Petalio Blossom (Mobile App)",
    category: "Mobile App",
    group: "Mobile App",
    description:
      "A comprehensive Flutter-based mobile management system featuring modules for daily harvest tracking, customer management, employee attendance, and order processing.",
    tags: ["Flutter", "Dart"],
    githubUrl:
      "https://github.com/sahas-hasaranga/petalio-blossom-management-system",
    images: [
      petalioMobileCover,
      petalioMobile1,
      petalioMobile2,
      petalioMobile3,
      petalioMobile4,
      petalioMobile5,
    ],
  },
  {
    title: "Petalio Blossom (Web Portal)",
    category: "Full-Stack Web",
    group: "Web & Systems",
    description:
      "An enterprise floriculture farm, inventory & wholesale order management web portal with ML seasonal demand forecasting. NIBM HNDSE Final Project.",
    tags: ["React", "Node.js", "MySQL", "Python ML"],
    githubUrl: "https://github.com/Tharushi200/petalio-blossom",
    images: [petalioWeb1, petalioWeb2, petalioWeb3, petalioWeb4],
  },
  {
    title: "Quickshop E-Commerce",
    category: "Mobile App",
    group: "Mobile App",
    description:
      "Full-stack Android E-Commerce App (Java) with a fast Node.js Fastify + SQLite REST API backend, JWT authentication, live order tracking, notifications, and seller dashboard.",
    tags: ["Java", "Android", "Fastify", "SQLite"],
    githubUrl: "https://github.com/sahas-hasaranga/Quickshop-Ecommerce",
    images: [
      quickshopCover,
      quickshop1,
      quickshop2,
      quickshop3,
      quickshop4,
      quickshop5,
      quickshop6,
      quickshop7,
    ],
  },
  {
    title: "Healthcare Clinic Data Warehouse",
    category: "Data Engineering",
    group: "Data & ML",
    description:
      "An enterprise-grade Healthcare Clinic Data Warehouse featuring an automated Python & Pandas ETL pipeline, PostgreSQL star-schema modeling, OLAP analytics, and Metabase BI dashboards.",
    tags: ["PostgreSQL", "Python", "Pandas", "Metabase"],
    githubUrl: "https://github.com/sahas-hasaranga/data-warehouse-assignment-CW",
    images: [healthcareDw1, healthcareDw2, healthcareDw3, healthcareDw4],
  },
  {
    title: "NextGen Pharmacy System",
    category: "Management System",
    group: "Web & Systems",
    description:
      "A comprehensive pharmacy management system built with PHP and MySQL, leveraging advanced data structures (BST, Priority Queues, Graphs) for fast drug inventory search and optimized delivery routing.",
    tags: ["PHP", "MySQL", "Data Structures", "JavaScript"],
    githubUrl: "https://github.com/sahas-hasaranga/NextGen-Pharmacy",
    images: [
      nextgenPharmacy1,
      nextgenPharmacy2,
      nextgenPharmacy3,
      nextgenPharmacy4,
    ],
  },
];

const FILTERS: FilterGroup[] = [
  "All",
  "Mobile App",
  "Web & Systems",
  "Data & ML",
];

function getCount(filter: FilterGroup) {
  if (filter === "All") return PROJECTS.length;
  return PROJECTS.filter((project) => project.group === filter).length;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("All");
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const wheelLockRef = useRef(0);

  const updateFilterIndicator = useCallback((filter: FilterGroup) => {
    const activeTab = tabRefs.current[filter];
    const indicator = indicatorRef.current;

    if (!activeTab || !indicator) return;

    indicator.style.transform = `translate(${activeTab.offsetLeft}px, ${activeTab.offsetTop}px)`;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.height = `${activeTab.offsetHeight}px`;
    indicator.style.opacity = "1";
  }, []);

  useEffect(() => {
    updateFilterIndicator(activeFilter);
    const handleResize = () => updateFilterIndicator(activeFilter);
    window.addEventListener("resize", handleResize);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => updateFilterIndicator(activeFilter));
    }
    return () => window.removeEventListener("resize", handleResize);
  }, [activeFilter, updateFilterIndicator]);

  const openGallery = (project: Project, startIndex = 0) => {
    setGalleryProject(project);
    setActiveImageIndex(startIndex);
  };

  const closeGallery = useCallback(() => {
    setGalleryProject(null);
  }, []);

  const showNext = useCallback(() => {
    setGalleryProject((current) => {
      if (!current || current.images.length <= 1) return current;
      setActiveImageIndex((prev) => (prev + 1) % current.images.length);
      return current;
    });
  }, []);

  const showPrev = useCallback(() => {
    setGalleryProject((current) => {
      if (!current || current.images.length <= 1) return current;
      setActiveImageIndex(
        (prev) => (prev - 1 + current.images.length) % current.images.length
      );
      return current;
    });
  }, []);

  useEffect(() => {
    if (!galleryProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [galleryProject, closeGallery, showNext, showPrev]);

  const handleStageWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!galleryProject || galleryProject.images.length <= 1) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;

    const delta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    if (delta > 15) {
      wheelLockRef.current = now;
      showNext();
    } else if (delta < -15) {
      wheelLockRef.current = now;
      showPrev();
    }
  };

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.group === activeFilter);

  return (
    <section id="projects" className="section section-compact">
      <div className="section-header-row">
        <div>
          <p className="section-eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
        </div>
        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter projects by category"
        >
          <span
            ref={indicatorRef}
            className="filter-sliding-pill"
            aria-hidden="true"
          />
          {FILTERS.map((filter) => (
            <button
              key={filter}
              ref={(el) => {
                tabRefs.current[filter] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-pill${activeFilter === filter ? " active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              <span>{filter}</span>
              <span className="filter-count">{getCount(filter)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <article
            key={`${activeFilter}-${project.title}`}
            className="project-card project-card-animate"
            style={{ animationDelay: `${index * 45}ms` }}
          >
            <button
              type="button"
              className="project-image-wrapper project-image-trigger"
              onClick={() => openGallery(project, 0)}
              aria-label={`View ${project.title} screenshots (${project.images.length})`}
            >
              <Image
                src={project.images[0]}
                alt={`${project.title} preview`}
                className="project-image"
                sizes="(max-width: 640px) 100vw, (max-width: 992px) 50vw, 33vw"
              />
              <span className="project-category-badge">{project.category}</span>
              <span className="project-gallery-badge">
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                {project.images.length > 1
                  ? `${project.images.length} Photos`
                  : "Preview"}
              </span>
            </button>

            <div className="project-card-body">
              <div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-card-footer">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark btn-sm"
                >
                  <svg
                    height="15"
                    viewBox="0 0 16 16"
                    width="15"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                  GitHub
                </a>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => openGallery(project, 0)}
                >
                  Gallery
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Lightbox Gallery Modal */}
      {galleryProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${galleryProject.title} screenshot gallery`}
            onClick={closeGallery}
          >
            <div
              className="lightbox-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="lightbox-header">
                <div className="lightbox-title-group">
                  <h3 className="lightbox-title">{galleryProject.title}</h3>
                  <span className="lightbox-counter">
                    {activeImageIndex + 1} / {galleryProject.images.length}
                  </span>
                </div>
                <div className="lightbox-header-actions">
                  <a
                    href={galleryProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    GitHub
                  </a>
                  <button
                    type="button"
                    className="lightbox-close"
                    aria-label="Close gallery"
                    onClick={closeGallery}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="lightbox-stage" onWheel={handleStageWheel}>
                {galleryProject.images.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-nav lightbox-prev"
                    aria-label="Previous screenshot"
                    onClick={showPrev}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                )}

                <div
                  key={`${galleryProject.title}-${activeImageIndex}`}
                  className="lightbox-image-frame"
                >
                  <Image
                    src={galleryProject.images[activeImageIndex]}
                    alt={`${galleryProject.title} screenshot ${activeImageIndex + 1}`}
                    className="lightbox-image"
                    priority
                  />
                </div>

                {galleryProject.images.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-nav lightbox-next"
                    aria-label="Next screenshot"
                    onClick={showNext}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                )}
              </div>

              {galleryProject.images.length > 1 && (
                <div className="lightbox-thumbs" role="tablist" aria-label="Screenshots">
                  {galleryProject.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeImageIndex}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`lightbox-thumb${idx === activeImageIndex ? " active" : ""}`}
                      onClick={() => setActiveImageIndex(idx)}
                    >
                      <Image
                        src={img}
                        alt={`${galleryProject.title} thumbnail ${idx + 1}`}
                        className="lightbox-thumb-img"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
