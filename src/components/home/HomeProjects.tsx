
import { useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiX } from "react-icons/fi";
import type { HomeProjectsData } from "@/data/home/homeProjectsData";
import { homeBadgeFont, homeHeadingFont } from "@/types/homeHeadingFont";

export default function HomeProjects({ data }: { data: HomeProjectsData }) {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const cardTaskLimit = 3;
  const dialogRef = useRef<HTMLDialogElement>(null);

  const category = data.categories[categoryIndex];
  const project = category.projects[projectIndex];

  return (
    <section className="home-section home-projects">
      <div className="container">
        <div className="home-projects-header">
          <h2 className={`home-section-title ${homeHeadingFont.className}`}>
            {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
          </h2>
          <p className="home-section-description">{data.description}</p>
        </div>

        <div className="home-projects-tabs">
          {data.categories.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === categoryIndex}
              className="home-projects-tab"
              onClick={() => {
                setCategoryIndex(index);
                setProjectIndex(0);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="home-projects-list" key={category.name}>
          {category.projects.map((item, index) => (
            <article key={item.name} className="home-projects-card" style={{ top: `${96 + index * 10}px` }}>
              <div className="home-projects-media">
                <div className="home-projects-device">
                  <div className="home-projects-desktop">
                    <img className="home-projects-image" src={item.image} alt={`${item.name} desktop preview`} />
                  </div>
                  <span className="home-projects-stand" />
                  <div className="home-projects-mobile">
                    <img className="home-projects-image" src={item.mobileImage} alt={`${item.name} mobile preview`} />
                  </div>
                </div>
              </div>
              <div className="home-projects-content">
                <span className={`home-projects-badge ${homeBadgeFont.className}`}>{category.name}</span>
                <h3 className={`home-projects-title ${homeHeadingFont.className}`}>{item.name}</h3>
                <p className="home-projects-text">{item.summary}</p>
                <div className="home-projects-card-tasks">
                  {item.taskGroups.map((group) => (
                    <div key={group.title}>
                      <h4 className={`home-projects-task-title ${homeHeadingFont.className}`}>{group.title}</h4>
                      <ul className="home-projects-task-list">
                        {group.tasks.slice(0, cardTaskLimit).map((task) => (
                          <li key={task}>
                            <FiCheck aria-hidden="true" /> {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  className="home-projects-button"
                  onClick={() => {
                    setProjectIndex(index);
                    requestAnimationFrame(() => dialogRef.current?.showModal());
                  }}
                >
                  {data.buttonLabel} <FiArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="home-projects-dialog"
        aria-label={project.name}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className="home-projects-dialog-body">
          <button type="button" className="home-projects-close" aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <FiX aria-hidden="true" />
          </button>
          <span className="home-projects-category">{category.name}</span>
          <h3 className={`home-projects-title ${homeHeadingFont.className}`}>{project.name}</h3>
          <p className="home-projects-text">{project.description}</p>
          <img className="home-projects-dialog-image" src={project.image} alt="" />
          <div className="home-projects-task-groups">
            {project.taskGroups.map((group) => (
              <div key={group.title}>
                <h4 className={`home-projects-task-title ${homeHeadingFont.className}`}>{group.title}</h4>
                <ul className="home-projects-task-list">
                  {group.tasks.map((task) => (
                    <li key={task}>
                      <FiCheck aria-hidden="true" /> {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}