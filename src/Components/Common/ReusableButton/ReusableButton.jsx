import React from 'react'
import {Button} from "@mui/material"

function ReusableButton({size="small",color="primary",bgcolor="primary",variant="contained",borderRadius="20px",children}) {
  return (
    <Button size={size}
    color={color}
    variant={variant}
          sx={{ borderRadius }}
>
      {children}
    </Button>
    


  )
}

export default ReusableButton