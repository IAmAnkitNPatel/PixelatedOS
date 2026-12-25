import HomeExplorerHeader from "./components/HomeExplorerHeader";
import HomeExplorerBody from "./components/HomeExplorerBody";
import { cloneElement, useEffect, useState } from "react";
import { homeExplorerData } from "../../../Home_Explorer/home_explorer_data";
import HomeExplorerContext from "./HomeExplorerContext";

export default function HomeExplorer() {

  const [homeExplorerInstanceID, setHomeExplorerInstanceID] = useState(null);

    console.log("HomeExplorer homeExplorerInstanceID id: ", homeExplorerInstanceID);
  

  const [currentRoom, setCurrentRoom] = useState(homeExplorerData);//
  useEffect(()=>{
    if(homeExplorerInstanceID){
      <HomeExplorerContext
        setHomeExplorerInstanceData = {true}
        id = {homeExplorerInstanceID}
        object = {currentRoom}
      />
    }
  },[currentRoom]);

  const handleCurrentRoom = (room)=>{
    setCurrentRoom(room);
    console.log("currentRoom: ",currentRoom);
    // handleNavigationHistory(currentRoom);
    // console.log("After");
  };

  const handleRoomDoubleClick = (room) =>{
    setCurrentRoom(room);
    handleNavigationHistory(room);
    handleShowNavigationHistory("dbClickEnterRoom" ,room);
  }

  const [navigationHistory, setNavigationHistory] = useState([homeExplorerData]);//
  // console.log("navigationHistory", navigationHistory);
  const handleNavigationHistory = (room) =>{
    // setNavigationHistory(prevNavigationHistory => [...prevNavigationHistory, currentRoom])
    // console.log("navigationHistory: ", navigationHistory);

    console.log("navigationHistory before splice: ", [...navigationHistory]);
    console.log("currentRoom", currentRoom);
    console.log("room", room);
    // const currentRoomIndex = navigationHistory.indexOf(currentRoom);
    const currentRoomIndex = navigationHistory.findIndex((room)=> room.id === currentRoom.id);
    console.log("currentRoomIndex", currentRoomIndex);
    navigationHistory.splice(currentRoomIndex+1);
    console.log("navigationHistory after splice: ", navigationHistory);
    const updatedNavigationHistory = [...navigationHistory, room];
    setNavigationHistory(updatedNavigationHistory);

    console.log("navigationHistory: ", updatedNavigationHistory);


  };

  const handleBackButton = () =>{
    const currentRoomIndex = navigationHistory.indexOf(currentRoom);
    const previousRoomIndex = currentRoomIndex - 1;
    if (previousRoomIndex>=0){
      console.log("currentRoomIndex", currentRoomIndex);
      console.log("previousRoomIndex", previousRoomIndex);
      const previousRoom = navigationHistory[previousRoomIndex];
      console.log("previousRoom", previousRoom);
      console.log("navigationHistory", navigationHistory);
      setCurrentRoom(previousRoom); 
      // 
      handleShowNavigationHistory("backArrowButton", null);
    }
  }

  const handleForwardButton = ()=>{
    const currentRoomIndex = navigationHistory.indexOf(currentRoom);
    const forwardRoomIndex = currentRoomIndex + 1;

    const navigationHistoryLength = navigationHistory.length;
    console.log("navigationHistoryLength", navigationHistoryLength);
    if(forwardRoomIndex < navigationHistoryLength){
      const forwardRoom = navigationHistory[forwardRoomIndex];
      console.log("forwardRoomIndex", forwardRoomIndex);
      console.log("forwardRoom", forwardRoom);
      setCurrentRoom(forwardRoom);
      // 
      handleShowNavigationHistory("forwardArrowButton", forwardRoom);
    }
  }

  const [selectedObject, setSelectedObject] = useState();//

  const handleSelectObject = (event, child) =>{
    // const selectedObject = event.target;
    // console.log("selectedObject", selectedObject);
    // console.log("event.target", event.target);
    // console.log("child", child);
    const selectedObject = child;
    setSelectedObject(selectedObject);
    console.log("selectedObject", selectedObject);
  };

  const handleDeleteButton1 = () =>{
    if(!selectedObject){
      alert("No Object Selected!!!");
      return;
    }
    console.log("Delete: ", selectedObject);
    let newArray = [...currentRoom.children]
    console.log("newArray before .filter", newArray);
    newArray = newArray.filter((room)=>
      room.id !== selectedObject.id
    );
    console.log("newArray after .filter", newArray);

    // setCurrentRoom((currentRoom)=>({
    //   ...currentRoom,
    //   children: newArray
    // }));
    // const key = selectedObject;
    let dataCurrentRoom = homeExplorerData;
    let currentRoomData = (currentRoom) => {

    }

    let node = homeExplorerData;
    const key = currentRoom;

    const findRoom = (node, key) =>{
      if (node.id === key.id){
        return node;
      }
      
      if(node.children && node.children.length > 0){
        // node = node.children;
        for (const child of node.children) {
          const found = findRoom(child, key);
          if(found) {
            return found;
          }
        }
      } 
    }
    const currentRoomInData = findRoom(node, key);
    // console.log("delObj", delObj);
    console.log("found findCurrentRoom" ,currentRoomInData);

    /*
    const updatedFindCurrentRoom = findCurrentRoom.children.filter((child)=>{
      return child.id !== selectedObject.id
    });
  
    console.log("updatedFindCurrentRoom", updatedFindCurrentRoom);

    findCurrentRoom.children = updatedFindCurrentRoom;
*/
    const updatedCurrentRoomTree ={
      ...currentRoomInData,
      children: currentRoomInData.children.filter((child)=> {
        return child.id !== selectedObject.id
      })
    }
    // findCurrentRoom = updatedCurrentRoomTree;
    console.log("updatedCurrentRoomTree", updatedCurrentRoomTree)
    
    setCurrentRoom(updatedCurrentRoomTree);
    console.log("homeExplorerData", homeExplorerData);
    // findCurrentRoom ={...prev,
    //   children: updatedFindCurrentRoom 
    // };

    // console.log("homeExplorerData", homeExplorerData);
    // setCurrentRoom(currentRoom);
    setSelectedObject(null);
  };

  const handleDeleteButton = () =>{
    if(!selectedObject){
      alert("No Object Selected!!!");
      return;
    }
    console.log("Delete: ", selectedObject);

    const findRoomInData = (node, key) =>{
      if (node.id === key.id){
        return node;
      }

      if(node.children && node.children.length > 0){
        // node = node.children;
        for (const child of node.children) {
          const found = findRoomInData(child, key);
          if(found) {
            return found;
          }
        }
      } 
    }
    let currentRoomInData = findRoomInData(homeExplorerData, currentRoom);

    console.log("found currentRoomInData" ,currentRoomInData);

    // currentRoomInData = {
    //   ...currentRoomInData,
    //   children: currentRoomInData.children.filter((child)=> {
    //     return child.id !== selectedObject.id
    //   })
    // }
    currentRoomInData.children = currentRoomInData.children.filter((child)=> {
        return child.id !== selectedObject.id
      })

    console.log("currentRoomInData", currentRoomInData);
    console.log("homeExplorerData", homeExplorerData);
    setCurrentRoom({...currentRoomInData});
    setSelectedObject(null);
  };

  const [copiedObject, setCopiedObject] = useState(null);//
  const handleCopyButton = () =>{
    if(!selectedObject){
      alert("No Object Selected!!!");
      return;
    };
    setCopiedObject(selectedObject);
    console.log("copy selectedObject", selectedObject);
    console.log("copiedObject", copiedObject);
    
    setSelectedObject(null);
  };

  const [cutObject, setCutObject] = useState(null);//
  const handleCutButton = () =>{
    if(!selectedObject){
      alert("No Object Selected!!!");
      return;
    };
    setCutObject(selectedObject);
    console.log("cut selectedObject", selectedObject);
    console.log("cutObject", cutObject);

    const findRoomInData = (node, key) =>{
      if (node.id === key.id){
        console.log("cut node found", node);
        return node;
      }

      if(node.children && node.children.length > 0){
        // node = node.children;
        for (const child of node.children) {
          const found = findRoomInData(child, key);
          if(found) {
            return found;
          }
        }
      } 
    }
    let currentRoomInData = findRoomInData(homeExplorerData, currentRoom);

    console.log("found currentRoomInData" ,currentRoomInData);

    currentRoomInData.children = currentRoomInData.children.filter((child)=> {
        return child.id !== selectedObject.id
      })

    console.log("currentRoomInData", currentRoomInData);
    console.log("homeExplorerData", homeExplorerData);
    setCurrentRoom({...currentRoomInData});
    
    setSelectedObject(null);
  };

  const handlePasteButton = ()=>{
    if(!copiedObject && !cutObject){
      alert("Nothing to Paste");
      return;
    }
    const pasteObject = structuredClone((copiedObject || cutObject));
  
    if(copiedObject) {
      pasteObject.id = crypto.randomUUID();
    }
    
    console.log("pasteObject: ", pasteObject);

    setCopiedObject(null);
    setCutObject(null);

    const findRoomInData = (node, key) =>{
      if (node.id === key.id){
        return node;
      }

      if(node.children && node.children.length > 0){
        // node = node.children;
        for (const child of node.children) {
          const found = findRoomInData(child, key);
          if(found) {
            return found;
          }
        }
      } 
    }
    let currentRoomInData = findRoomInData(homeExplorerData, currentRoom);

    console.log("found currentRoomInData" ,currentRoomInData);

    currentRoomInData.children.push(pasteObject);
    console.log("currentRoomInData after pasting" ,currentRoomInData);
    setCurrentRoom(currentRoomInData);
  };

    const handleRenameButton = () =>{
    if(!selectedObject){
      alert("No Object Selected!!!");
      return;
    };

    const renameInput = prompt("Enter new Name: ");

    if(!renameInput || !renameInput.trim) {
      alert("Enter a Name");
      return;
    }

    const findRoomInData = (node, key) =>{
      if (node.id === key.id){
        return node;
      }

      if(node.children && node.children.length > 0){
        // node = node.children;
        for (const child of node.children) {
          const found = findRoomInData(child, key);
          if(found) {
            return found;
          }
        }
      } 
    }
    let selectedRoomInData = findRoomInData(homeExplorerData, selectedObject);

    console.log("found selectedRoomInData" ,selectedRoomInData);

    selectedRoomInData.name = renameInput;

    let currentRoomInData = findRoomInData(homeExplorerData, currentRoom);

    console.log("found currentRoomInData" ,currentRoomInData);
    setCurrentRoom({...currentRoomInData});

    setSelectedObject(null);
  };

  const [showNavigationHistory ,setShowNavigationHistory] = useState([homeExplorerData]);//

  const handleShowNavigationHistory1 = (room) => {
    if(room){
      setShowNavigationHistory(prev=>[...prev, room]);
    }
    // console.log("showNavigationHistory", showNavigationHistory);
    const currentRoomIndexInShowNavigationHistory = showNavigationHistory.indexOf(currentRoom);
    console.log("currentRoom and currentRoomIndexInShowNavigationHistory", currentRoom, currentRoomIndexInShowNavigationHistory);
    if(room){
      showNavigationHistory.splice(currentRoomIndexInShowNavigationHistory+1);
    }
    if(!room){
      console.log("hello")
        showNavigationHistory.splice(currentRoomIndexInShowNavigationHistory);
    }
  };
  console.log("showNavigationHistory", showNavigationHistory);
  // handleShowNavigationHistory();

  const handleShowNavigationHistory = (action, room)=>{
    if(action=== "dbClickEnterRoom"){
      console.log("action: dbClickEnterRoom");
      console.log("entered room: ", room);

      setShowNavigationHistory(setNavigationHistory=>[...setNavigationHistory, room]);

      console.log("showNavigationHistory", showNavigationHistory);

      

    } else if(action=== "backArrowButton"){
      console.log("action: backArrowButton");
      console.log("null room", room);

      const currentRoomIndexInShowNavigationHistory = showNavigationHistory.indexOf(currentRoom);
      
      console.log("currentRoom and currentRoomIndexInShowNavigationHistory", currentRoom, currentRoomIndexInShowNavigationHistory);

      const updatedShowNavigationHistory = showNavigationHistory.slice(0, currentRoomIndexInShowNavigationHistory);

      setShowNavigationHistory(updatedShowNavigationHistory);

      console.log("showNavigationHistory", showNavigationHistory);

    } else if(action=== "forwardArrowButton"){
      console.log("action: forwardArrowButton");
      console.log("forward room", room);

      setShowNavigationHistory(showNavigationHistory=>[...showNavigationHistory, room]);

      console.log("showNavigationHistory", showNavigationHistory);
      
    }
  };
  return(
    
    
    <div className="home-explorer">

      {!homeExplorerInstanceID && (
        <HomeExplorerContext
          createHomeExploreInstanceData = {true}
          handleSetHomeExplorerInstanceID = {(id) => setHomeExplorerInstanceID(id)}
        />
      )}
      <HomeExplorerHeader
        currentRoom = {currentRoom}
        handlecurrentRoom = {handleCurrentRoom}
        setCurrentRoom ={setCurrentRoom}
        handleBackButton ={handleBackButton}
        // navigationHistory ={navigationHistory}
        handleForwardButton = {handleForwardButton}

        handleDeleteButton = {handleDeleteButton}
        handleCopyButton = {handleCopyButton}
        handleCutButton = {handleCutButton}
        handlePasteButton = {handlePasteButton}
        handleRenameButton = {handleRenameButton}
        showNavigationHistory = {showNavigationHistory}
        handleShowNavigationHistory = {handleShowNavigationHistory}
      />
      <HomeExplorerBody
        handleNavigationHistory = {handleNavigationHistory}
        handleCurrentRoom = {handleCurrentRoom}
        currentRoom = {currentRoom}
        handleRoomDoubleClick ={handleRoomDoubleClick}
        handleSelectObject ={handleSelectObject}
      />
    </div>
    
  );
}