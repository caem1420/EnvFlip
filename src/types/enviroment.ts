/**
 * Represents an environment section inside a .env file.
 */
export interface Environment {
    /** Environment identifier, such as "dev", "qa", or "prod". */
    name: string,
    /** Start line of the section. */
    startLine: number,
    /** Start line of the section. */
    endLine: number,
    /** Number of active variables. */
    activeAssignments: number,
    /** Number of commented variables. */
    commentedAssignments: number
};

/**
 * Represents an environment document (.env).
 */
export interface EnvironmentDocument {
    /** Number of sections. */
    environments: Environment[];
    /** Environment active. */
    activeEnvironment: string | null;
}