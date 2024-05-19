import { AppSections } from "@app/constants";
import { setAppSection } from "@app/redux/slices";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const Dashboard = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setAppSection(AppSections.mainSection));
  }, []);
  return <div>Dashboard</div>;
};

export { Dashboard };
