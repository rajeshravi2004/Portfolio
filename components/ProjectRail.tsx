import Image from "next/image";
import { ArrowUpRight, GithubIcon } from "@/components/Icons";
import { TechIcon } from "@/components/TechIcons";
import { projects, type Project } from "@/lib/content";

function ProjectVisual({ kind, title }: { kind: Project["visual"]; title: string }) {
  if (kind !== "resume" && kind !== "music") {
    return (
      <div className="product-preview screenshot-preview">
        <div className="preview-bar" aria-hidden="true"><i /><i /><i /><span>{title}</span></div>
        <Image src={`/projects/${kind}.webp`} alt={`${title} website`} width={1200} height={800} sizes="(max-width: 900px) 92vw, 600px" />
      </div>
    );
  }

  if (kind === "resume") {
    return (
      <div className="product-preview resume-preview" aria-hidden="true">
        <div className="preview-bar"><i /><i /><i /><span>Resume Studio / Editor</span></div>
        <div className="resume-shell">
          <aside><strong>Content</strong><span>Profile</span><span>Experience</span><span>Projects</span><span>Skills</span></aside>
          <div className="resume-paper"><h4>Rajesh R</h4><small>Full-stack developer</small><i /><b /><i /><i /><b /><i /><i /></div>
          <div className="resume-action">Export PDF</div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-preview music-preview" aria-hidden="true">
      <div className="preview-bar"><i /><i /><i /><span>Rajify / For you</span></div>
      <div className="music-shell">
        <aside><strong>RAJIFY</strong><span>Discover</span><span>Your library</span><span>Playlists</span></aside>
        <div className="music-content"><small>Made for you</small><h4>Keep the day moving.</h4><div className="album-row"><i>R</i><i>01</i><i>02</i></div></div>
        <div className="player-bar"><span>Rajify mix</span><div><i /><b /><i /></div><small>02:18 / 03:42</small></div>
      </div>
    </div>
  );
}

export function ProjectRail() {
  return (
    <div className="featured-projects">
      {projects.map((project) => (
        <article className={`project-card project-${project.visual}`} key={project.number} data-reveal="project" data-spotlight>
          <div className="project-visual-wrap"><span className="project-visual-label">{project.type}<span>/{project.number}</span></span><div className="project-aura" aria-hidden="true" /><ProjectVisual kind={project.visual} title={project.title} /><div className={`preview-motion preview-motion-${project.visual}`} aria-hidden="true">{project.visual === "resume" ? <><span>Draft</span><i /><span>Preview</span><i /><span>Export ↗</span></> : project.visual === "music" ? <>{Array.from({ length: 20 }, (_, index) => <i key={index} style={{ animationDelay: `${index * -0.17}s` }} />)}</> : <span>{project.type} ↗</span>}</div></div>
          <div className="project-copy">
            <div className="project-overline"><span>{project.number}</span><p>{project.type}</p></div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <div className="tag-row">{project.stack.map((item) => <span key={item}><TechIcon name={item} />{item}</span>)}</div>
            <div className="project-actions">
              {project.demo && <a className="button" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>Open live demo <ArrowUpRight /></a>}
              {project.github && <a className="project-github" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}><GithubIcon />View source</a>}
              {project.links?.map((link) => <a className="project-github" key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on ${link.label}`}>{link.label} <ArrowUpRight /></a>)}
            </div>
            {project.downloads && <div className="project-downloads" aria-label={`${project.title} downloads`}>
              {project.downloads.map((download) => <a key={download.href} href={download.href} aria-label={`Download ${project.title} ${download.label}`}><span aria-hidden="true">↓</span>Download {download.label}</a>)}
            </div>}
          </div>
        </article>
      ))}
    </div>
  );
}
