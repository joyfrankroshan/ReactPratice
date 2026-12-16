import React from "react";
import { AppBar, Toolbar, Box, Typography } from "@mui/material";
import { HeaderDatas } from "../Data/Header";
import ImageBox from "../Common/ImageBox/ImageBox";
import headerimg from "../../assets/headerlogo.webp";
import ReusableButton from "../Common/ReusableButton/ReusableButton";
function Header() {
  return (
    <AppBar position="sticky">
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <ImageBox src={headerimg} alt="headerimg" />
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor:"pointer",
            // "&.hover":{

            //               transform:"translateY(-5px)"


            // }
          }}
        >
          {HeaderDatas.map((item) => (
            <Typography key={item.id} sx={{
              cursor:"pointer",
              transition:"all 0.3s ease",
              "&:hover":{
                transform:"translateY(-5px)",
                        color: "#FFD700",

              }
            }}>{item.label}</Typography>
          ))}
        </Box>

        <Box sx={{
            display:"flex",
            gap:1.2,
            alignItems:"center",
            justifyContent:"center"
          }}>
            <ReusableButton>Contact</ReusableButton>
            </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
