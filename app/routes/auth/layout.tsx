import { Outlet } from "react-router";

export default function AuthLayout() {
    return (
        <div className="box-border w-full h-full py-16 relative before:absolute before:top-0 before:start-1/2 before:bg-no-repeat before:bg-center before:bg-cover before:w-full before:h-screen before:transform before:-translate-x-1/2 dark:bg-neutral-900 before:bg-[url(/hero-gradient.svg)]">
            <Outlet/>
        </div>
    )
}