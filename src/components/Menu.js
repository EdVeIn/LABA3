import React from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { labs } from "../pages/labs/Labs.js";

const drawerWidth = 240;

export default function Menu() {
  const location = useLocation();
  const current = location.pathname;

  return (
    <Drawer variant="permanent" anchor = "left" sx={{ width: drawerWidth, flexShrink: 0, "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box",},}}>
      <Toolbar />
      <Typography variant="h3" sx={{ px: 2, pt: 1, color: "text.primary" }}>
        Меню
      </Typography>
      <Divider />
      <List>
        {labs.map((lab) => {
          const to = `/labs/${lab.id}`;
          const selected = current === to;
          return (
            <ListItem key={lab.id} disablePadding>
              <ListItemButton component={RouterLink} to={to} selected={selected}>
                <ListItemText primary={lab.title} secondary={lab.description} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
}