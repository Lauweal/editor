import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), layout('./routes/auth/layout.tsx', [
    route("auth/login", "./routes/auth/login.tsx"),
]), layout('./routes/space/layout.tsx', [
    route(":space/document/:id", "./routes/space/document.tsx"),
])] satisfies RouteConfig;
