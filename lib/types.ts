import { Plan, PlanVersion } from "@/src/generated";

// Create a new type that includes the relation
<<<<<<< HEAD
export type PlanWithVersions = Plan & {
=======
export type PlanWithVersions = Plan& {
>>>>>>> f09b940f0b47eff93c51ae30d354d70a8abacf6f
  versions: PlanVersion[];
};