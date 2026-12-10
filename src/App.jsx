import './index.css';
import DesktopIcon from './components/DesktopIcons';
import HomeAppShell from './components/HomeAppShell';
import { useState } from 'react';
import TaskbarApps from './components/TaskbarApps';
import { Apps } from './config/apps';
// import HomeAppShell from './components/HomeAppShell';

export default function App() {
  

  // const [isOpen, setIsOpen] = useState(false);

  const [openApps, setOpenApps] = useState([]);

  const handleOpenHomeExplorer = () => {
    // alert("Opening Home Explorer!");

    const offset = (openApps.length % 10)*25;

    
  
    console.log(100 + offset)
    const newInstance = {
      id: crypto.randomUUID(),
      appId: Apps.homeExplorer.id,
      isMinimized: false,
      initialPosition: {
        x: 100 + offset, 
        y: 100 + offset
      }
    };
    setOpenApps((prev) => [...prev, newInstance]);
  };

  const handleCloseHomeExplorer = (idToClose) => {
    setOpenApps((prev) => prev.filter((app) => app.id !== idToClose));
  };

  const handleHomeAppShellMinimize = (idToMinimize) => {
    console.log("handleHomeAppShellMinimize")
    setOpenApps((prev) => prev.map((app) => app.id === idToMinimize ? {...app, isMinimized: !app.isMinimized } : app));
  }

  const groupedApps = openApps.reduce((acc, instance)=>{
    const { appId } = instance;

    if(!acc[appId]) {
      acc[appId] = [];
    }

    acc[appId].push(instance);

    return acc;
  }, {});

  const handleHomeAppShell1 = (app, isPreview = false)=>{
    return(
       <HomeAppShell
        key={app.id}
      app={app}
      appId={app.appId}
      appName={app.appName}
      initialPosition={app.initialPosition}
      isPreview={isPreview}
      closeApp={() => handleCloseHomeExplorer(app.id)}
      minimizeApp={() => handleHomeAppShellMinimize(app.id)}
      />
    )
  };

  const handleHomeAppShell = (app=null)=>{
    console.log("handleHomeAppShell app:", app)
    
    return(
      <HomeAppShell
              key={app.id}
              appName={app.appName}
              closeApp={() => handleCloseHomeExplorer(app.id)}
              initialPosition={app.initialPosition}
              minimizeApp={() => handleHomeAppShellMinimize(app.id)}
              app={app}
              appId={app.appId}
            />
    )

    return(
      <HomeAppShell
        id={appInstance.id}
        appInstance={appInstance}
        isPreview={true}

        appId={appInstance.appId}
        appName={appInstance.appName}
        // app={appInstance}
        // isPreview={true}
      />
    )
  };

  


  return (
    <>
      <div className="desktop">
        <div className="workspace">
          <DesktopIcon
            // name="Home Explorer"
            // icon="🏠"
            app={Apps.homeExplorer}
            openApp={handleOpenHomeExplorer}
            // openApp={() => setIsOpen(true)}
          />

          {/* {isOpen && (
            <HomeAppShell
              appName="Home Explorer"
              closeApp={() => setIsOpen(false)}
            />
          )} */}

          {openApps.map((app) => (
            handleHomeAppShell(app)
            // <HomeAppShell
            //   key={app.id}
            //   appName={app.appName}
            //   closeApp={() => handleCloseHomeExplorer(app.id)}
            //   initialPosition={app.initialPosition}
            //   minimizeApp={() => handleHomeAppShellMinimize(app.id)}
            //   app={app}
            //   appId={app.appId}
            // />
          ))}
          
        </div>
      </div>
      <div className='taskbar'>
        <div className="taskbar-left-section"></div>
        <div className="taskbar-middle-section">

          {Object.entries(groupedApps).map(([appId, instances]) => (
            <TaskbarApps
              key={appId}
              appId={appId}
              appInstances={instances}
              handleHomeAppShellMinimize={handleHomeAppShellMinimize}
              // handleHomeAppShell = {handleHomeAppShell}
            />
          ))}

        </div>
        <div className="taskbar-right-section"></div>

      </div>
    </>
  );
}