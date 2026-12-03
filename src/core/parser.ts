import type { Environment, EnvironmentDocument } from "../types/enviroment";

const ENV_MARKER_REGEX = /^\s*#\s*@env\s+([a-zA-Z0-9_-]+)\s*$/;

const ACTIVE_ASSIGNMENT_REGEX = /^\s*[A-Za-z_][A-Za-z0-9_.-]*\s*=/;

const COMMENTED_ASSIGNMENT_REGEX = /^\s*#\s*[A-Za-z_][A-Za-z0-9_.-]*\s*=/;

/**
 * Parses a .env file and identifies its environment sections.
 *
 * @param content - Raw content of the .env file.
 * @returns Detected environments and the inferred active environment.
 */
export function parseEnvironmentFile(content: string): EnvironmentDocument {
  // Step 1: Split the content into individual lines.
  const lines = content.split(/\r\n|\n|\r/);

  // Step 2: Find all environment markers.
  const environments: Environment[] = [];

  for (let i = 0; i < lines.length; i++) {
    const marker = lines[i].match(ENV_MARKER_REGEX);

    if (!marker) {
      continue;
    }

    environments.push({
      name: marker[1],
      startLine: i,
      endLine: lines.length,
      activeAssignments: 0,
      commentedAssignments: 0,
    });
  }

  // Step 3: Calculate the boundaries of each environment.
  for (let i = 0; i < environments.length; i++) {
    const current = environments[i];
    const next = environments[i + 1];

    if (next) {
      current.endLine = next.startLine;
    }
  }

  // Step 4: Count assignments in each environment.
  for (const environment of environments) {
    for (let i = environment.startLine + 1; i < environment.endLine; i++) {
      const line = lines[i];

      if (ACTIVE_ASSIGNMENT_REGEX.test(line)) {
        environment.activeAssignments++;
      } else if (COMMENTED_ASSIGNMENT_REGEX.test(line)) {
        environment.commentedAssignments++;
      }
    }
  }

  // Step 5: Infer the active environment.
  const activeEnvironments = environments.filter(
    (environment) => environment.activeAssignments > 0,
  );

  return {
    environments,
    activeEnvironment:
      activeEnvironments.length === 1 ? activeEnvironments[0].name : null,
  };
}
