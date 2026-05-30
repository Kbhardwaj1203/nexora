export function extractDomain(url) {
  if (!url || url === '#') return null
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, '')
    if (hostname === 'play.google.com') return null
    return hostname
  } catch {
    return null
  }
}

export function getProjectDomain(project) {
  if (project.logoDomain) return project.logoDomain
  return extractDomain(project.url)
}

export function getLogoSources(project) {
  const domain = getProjectDomain(project)
  if (!domain) return []

  return [
    `https://logo.clearbit.com/${domain}?size=128`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    `https://${domain}/favicon.ico`,
  ]
}

export function getProjectInitials(title) {
  return title
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}
