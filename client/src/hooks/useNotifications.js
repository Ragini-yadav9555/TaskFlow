import { useDispatch, useSelector } from "react-redux";

export const useNotifications = () => {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications);
  return { ...notifications, dispatch };
};
