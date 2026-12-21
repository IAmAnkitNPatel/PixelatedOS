import { useEffect, useState } from "react"
import { homeExplorerData } from "../../../Home_Explorer/home_explorer_data";

export default function HomeExplorerContext(props){
  const [homeExplorerInstancesData, setHomeExplorerInstancesData] = useState({});

  const createHomeExploreInstanceData = ()=>{
    const newInstance = {
      id: crypto.randomUUID(),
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
        [newInstance.id]: newInstance
      })
    );

    

    return
  }

  useEffect(()=>{
      if(props.createHomeExploreInstanceData){
        createHomeExploreInstanceData();
        props.handleSetHomeExplorerInstanceID(newInstance.id);
      }
    }, [props.createHomeExploreInstanceData]
    );

  

  const handleHomeExplorerData =(id, object)=>{
    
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
          ...(object.key === "copiedObject" && {
            copiedObject: object.value
          }),
          ...(object.key === "cutObject" && {
            cutObject: object.value
          }),
          ...(object.key === "showNavigationHistory" && {
            showNavigationHistory: object.value
          }),
          // HomeExplorerSidebar.jsx
          ...(object.key === "expandList" && {
            expandList: object.value
          })
        }
      })
    );
    
  };
  return(
    (props.createHomeExploreInstanceData && createHomeExploreInstanceData())
  )
}