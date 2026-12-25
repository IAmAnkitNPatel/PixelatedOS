import { useEffect, useState } from "react"
import { homeExplorerData } from "../../../Home_Explorer/home_explorer_data";

export default function HomeExplorerContext(props){

  console.log("HomeExplorerContext")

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

    console.log("HomeExplorerContext id: ", newInstance.id);

    return newInstance.id;
  }

  useEffect(()=>{
      if(props.createHomeExploreInstanceData){
        const newId = createHomeExploreInstanceData();
        props.handleSetHomeExplorerInstanceID(newId);
      }
    }, [props.createHomeExploreInstanceData]
  );

  const accessHomeExplorerInstanceData = () => {
    const instanceData = homeExplorerInstancesData[props.id];
    const objectData = instanceData[props.object];
    return objectData;
  };

  useEffect(()=>{
    if(props.accessHomeExplorerInstanceData){
      props.handleAccessHomeExplorerInstanceData(accessHomeExplorerInstanceData())
    }
  }, [props.accessHomeExplorerInstanceData]);
  
  

  const handleSetHomeExplorerInstanceData =()=>{
    const id = props.id;
    const object = props.object;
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

  useEffect(()=>{
    if(props.setHomeExplorerInstanceData){
      handleSetHomeExplorerInstanceData();
    }
  },[props.setHomeExplorerInstanceData]);

  useEffect(()=>{
    console.log("homeExplorerInstancesData:", homeExplorerInstancesData);
  },[homeExplorerInstancesData]);
  return
}