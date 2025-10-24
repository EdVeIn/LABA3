import React from "react";
import Box from "@mui/material/Box";

export default function Content({ children }) {
  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
      {children}
    </Box>
  );
}