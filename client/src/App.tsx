import { List, ListItem, ListItemText, Typography } from "@mui/material";
import {  useEffect, useState } from "react"
import axios from "axios";

function App() {
  const title = "Welcome to Reactivities"
  const url = "https://localhost:5001/api/activities"

  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    axios.get<Activity[]>(url)
      .then(response => setActivities(response.data)) 

    return () => {}
  }, [])

  return (
    <>
      <Typography variant="h3">{title}</Typography>
      <List>
        {activities.map((activity) => (
          <ListItem key={activity.id}><ListItemText>{activity.title}</ListItemText></ListItem>
        ))}
      </List>
    </>
  )
}

export default App
