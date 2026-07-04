import { useDispatch, useSelector } from "react-redux";

export const useProjects = () => {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.projects);
  return { ...projects, dispatch };
};
