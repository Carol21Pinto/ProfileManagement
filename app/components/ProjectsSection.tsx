"use client";

import { useState } from "react";

export default function ProjectsSection({ projects }: any) {

  const [activeTab, setActiveTab] = useState("case");

  const caseStudies = projects.slice(0, 2);
  const projectItems = projects.slice(2);

  const displayData =
    activeTab === "case" ? caseStudies : projectItems;

  return (

    <section>

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10">

        <h2 className="text-2xl md:text-3xl font-bold">
          Case Insights & Key Projects
        </h2>

        {/* TOGGLE */}
        <div
          className="
          flex
          border border-gray-300
          rounded-full
          overflow-hidden
          text-sm
          w-fit
          "
        >

          <button
            onClick={() => setActiveTab("case")}
            className={`
              px-4 py-2
              transition
              ${activeTab === "case"
                ? "bg-gray-200"
                : "bg-white"}
            `}
          >
            Case Studies
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`
              px-4 py-2
              transition
              ${activeTab === "projects"
                ? "bg-gray-200"
                : "bg-white"}
            `}
          >
            Projects
          </button>

        </div>

      </div>

      {/* CARDS */}
      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6 md:gap-8
        "
      >

        {displayData.map((project: any, index: number) => (

          <div
            key={index}
            className="
            bg-white
            rounded-xl
            shadow-md
            hover:shadow-xl
            transition
            overflow-hidden
            "
          >

            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">

              <h3 className="font-semibold text-lg">
                {project.title}
              </h3>

            </div>

          </div>

        ))}

      </div>

    </section>

  );
}