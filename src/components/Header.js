import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

export default function Header({ title = "Лабораторные работы" }) {
  return (
    <AppBar position="fixed" color="primary" enableColorOnDark>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} align="center">
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}