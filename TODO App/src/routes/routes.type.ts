import { Router } from "express";

export class Route {
  private static registeredRoutes: string[] = [];
  constructor(public path: string, public route: Router) {
    if (!path.startsWith("/")) {
      throw Error("Path must start with /");
    }
    if (Route.registeredRoutes.includes(path)) {
      throw Error("Path already exists");
    }
    Route.registeredRoutes.push(path);
  }
}

export type Routes = Route[];