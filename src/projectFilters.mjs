export function filterProjects(projects, selectedFilters) {
  const activeOptionIds = Object.values(selectedFilters)
    .filter((optionId) => optionId !== null && optionId !== undefined)
    .map(String);

  if (activeOptionIds.length === 0) return projects;

  return projects.filter((project) =>
    activeOptionIds.every((optionId) =>
      project.filters?.some((filter) => String(filter.id) === optionId),
    ),
  );
}
