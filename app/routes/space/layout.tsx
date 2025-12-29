import { Outlet } from "react-router";

export default function SpaceLayout() {
  return (
    <div className="w-full h-full flex">
      <div className="w-fit">1</div>
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}