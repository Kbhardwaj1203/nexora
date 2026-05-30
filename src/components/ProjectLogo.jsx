import { useState } from 'react'
import { getLogoSources, getProjectInitials } from '../utils/getProjectLogo'
import serviceIcons from './ServiceIcons'
import './ProjectLogo.css'

function ProjectLogo({ project }) {
  const sources = getLogoSources(project)
  const [sourceIndex, setSourceIndex] = useState(0)
  const hasLogo = sources.length > 0 && sourceIndex < sources.length

  const handleError = () => {
    setSourceIndex((prev) => prev + 1)
  }

  if (!hasLogo) {
    return (
      <div className="project-logo project-logo--fallback" style={{ background: project.gradient }}>
        <span className="project-logo__initials">{getProjectInitials(project.title)}</span>
        {serviceIcons[project.icon] && (
          <span className="project-logo__icon-fallback">{serviceIcons[project.icon]}</span>
        )}
      </div>
    )
  }

  return (
    <div className="project-logo">
      <img
        src={sources[sourceIndex]}
        alt={`${project.title} logo`}
        className="project-logo__img"
        onError={handleError}
        loading="lazy"
      />
    </div>
  )
}

export default ProjectLogo
