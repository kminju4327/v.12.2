// V12 Project Storage Engine
// Single source of truth for project persistence.

const KEY = 'dpg_projects';

function readStorage() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.warn('[ProjectStorage] invalid storage reset', error);
    return [];
  }
}

function writeStorage(projects) {
  localStorage.setItem(KEY, JSON.stringify(projects));
  window.dispatchEvent(new Event('brand-engine-project-saved'));
}

export function saveProject(project = {}) {
  const list = readStorage();
  const now = new Date().toISOString();

  const savedProject = {
    ...project,
    projectId: project.projectId || `project_${Date.now()}`,
    updatedAt: now,
    createdAt: project.createdAt || now,
  };

  const existingIndex = list.findIndex(
    (item) => item.projectId === savedProject.projectId
  );

  if (existingIndex >= 0) {
    list[existingIndex] = savedProject;
  } else {
    list.unshift(savedProject);
  }

  writeStorage(list);
  return savedProject;
}

export function loadProjects() {
  return readStorage();
}

export function getProject(projectId) {
  return readStorage().find((project) => project.projectId === projectId) || null;
}

export function deleteProject(projectId) {
  const next = readStorage().filter((project) => project.projectId !== projectId);
  writeStorage(next);
  return next;
}
