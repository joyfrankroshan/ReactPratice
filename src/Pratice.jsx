import { Box, Typography, Button } from "@mui/material"
import { useState } from "react"

export default function Pratice() {
  const items = [
    { id: 1, name: "pizza", price: 300 },
    { id: 2, name: "Burger", price: 200 },
    { id: 3, name: "Coffee", price: 100 },
  ]

  // One counter per item, not one shared counter — otherwise clicking "+"
  // on pizza would also bump burger and coffee.
  const [counts, setCounts] = useState({})

  const getCount = (id) => counts[id] || 0

  const increment = (id) => setCounts((prev) => ({ ...prev, [id]: getCount(id) + 1 }))
  const decrement = (id) => setCounts((prev) => ({ ...prev, [id]: Math.max(0, getCount(id) - 1) }))
  const reset = (id) => setCounts((prev) => ({ ...prev, [id]: 0 }))

  const total = items.reduce((sum, food) => sum + food.price * getCount(food.id), 0)

  return (
    <Box sx={{ p: 3 }}>
      {items.map((food) => (
        <Box key={food.id} sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1.5 }}>
          <Typography sx={{ minWidth: 90 }}>{food.name} (₹{food.price})</Typography>
          <Button onClick={() => decrement(food.id)}>-</Button>
          <Typography>{getCount(food.id)}</Typography>
          <Button onClick={() => increment(food.id)}>+</Button>
          <Button onClick={() => reset(food.id)}>reset</Button>
        </Box>
      ))}

      <Typography sx={{ fontWeight: 700, mt: 2 }}>Total: ₹{total}</Typography>
    </Box>
  )
}