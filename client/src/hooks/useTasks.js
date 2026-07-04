import { useDispatch, useSelector } from "react-redux";

export const useTasks = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks);
  return { ...tasks, dispatch };
};
