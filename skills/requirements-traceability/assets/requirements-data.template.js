// Habitus Requirements Catalog — data source for index.html
// Each entry follows the schema documented in the requirements-traceability skill.
// Keep this array updated as requirements move through Draft -> Approved -> Implemented -> Verified.

const REQUIREMENTS = [
  {
    id: "REQ-AUTH-001",
    title: "Role-based access restricted to the user's condominium scope",
    type: "Non-Functional",
    module: "Auth",
    priority: "High",
    status: "Approved",
    description: "All API operations must enforce that Admin and Resident users can only access data belonging to their own condominium. Manager users may access data across condominiums they manage.",
    acceptanceCriteria: [
      "Given an Admin user, when they request a resource from a different condominium, then the API returns 403/404 (not the resource).",
      "Given a Manager user, when they request a resource from any condominium they manage, then the API returns the resource.",
      "Given any authenticated user, when the condominium scope check fails, then no data from the other tenant is included in the response."
    ],
    roles: ["Manager", "Admin", "Resident"],
    relatedRequirements: [],
    designRefs: [],
    implementationRefs: [],
    testRefs: [],
    diagram: `sequenceDiagram
    participant U as User
    participant API as Habitus.Api
    participant SVC as Application Service
    participant DB as PostgreSQL
    U->>API: Request resource (CondominiumId=X)
    API->>SVC: Validate role + tenant scope
    SVC->>DB: Query WHERE CondominiumId = caller.scope
    DB-->>SVC: Rows within scope only
    SVC-->>API: DTO
    API-->>U: 200 OK (scoped data) / 403 (out of scope)`
  }
];
