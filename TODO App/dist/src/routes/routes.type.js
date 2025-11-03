export class Route {
    path;
    route;
    static registeredRoutes = [];
    constructor(path, route) {
        this.path = path;
        this.route = route;
        if (!path.startsWith("/")) {
            throw Error("Path must start with /");
        }
        if (Route.registeredRoutes.includes(path)) {
            throw Error("Path already exists");
        }
        Route.registeredRoutes.push(path);
    }
}
