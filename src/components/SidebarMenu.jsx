import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
// import "react-pro-sidebar/dist/css/styles.css";
import { Link } from "react-router-dom";

export default function SidebarMenu() {
  return (
    <Sidebar style={{ width: "250px", padding: 1 }}>
      <Menu iconShape="round" style={{ width: "250px", padding: 1 }}>
        <MenuItem component={<Link to="/" />}>Dashboard</MenuItem>
        <MenuItem component={<Link to="/profile" />}>Abnormals</MenuItem>
      </Menu>
    </Sidebar>
  );
}
