import { useState } from "react"
import { homeExplorerData } from "../../../Home_Explorer/home_explorer_data";

export default function HomeExplorerContext(){
  const [homeExplorerInstancesData, setHomeExplorerInstancesData] = useState({});

  const createHomeExploreInstanceData = ()=>{
    const newInstance = {
      id: crypto.randomUUID,
      currentRoom: homeExplorerData,
      navigationHistory: [homeExplorerData],
      selectedObject: "",
      copiedObject: null,
      cutObject: null,
      showNavigationHistory: [homeExplorerData],
      // HomeExplorerSidebar.jsx
      expandList: []
    }
    setHomeExplorerInstancesData(
      (prev)=>({
        ...prev,
        id: newInstance
      })
    );
  }

  const handleHomeExplorerData =(id, object)=>{
    const objectInData = homeExplorerInstancesData[id];
    setHomeExplorerInstancesData(
      (prev)=>({
        ...prev,
        [id]: {
          ...prev[id],
          ...(object.key === "currentRoom" && {
            currentRoom: object.value
          }),
          ...(object.key === "navigationHistory" && {
            navigationHistory: object.value
          }),
          ...(object.key === "selectedObject" && {
            selectedObject: object.value
          }),

          // id: crypto.randomUUID,
      // currentRoom: homeExplorerData,
      // navigationHistory: [homeExplorerData],
      // selectedObject: "",
      copiedObject: null,
      cutObject: null,
      showNavigationHistory: [homeExplorerData],
      // HomeExplorerSidebar.jsx
      expandList: []
        }
      })
    );
    if(object.key==="currentRoom"){
      setHomeExplorerInstancesData
    }
  };
  return(

  )
}