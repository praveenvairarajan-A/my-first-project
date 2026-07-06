import React from 'react'
import { useNavigate } from 'react-router-dom';

function Sidebar() {

  const navigate = useNavigate();
  return (

    <div className="m-3 position-fixed">
     <div className="d-flex flex-column gap-3 p-3">
        <img className="logo-text" src="src/assets/Instagram.png" alt="" />
        <div ><i className="bi bi-house-check"></i> Home</div>
        <div> <i className="bi bi-search"></i> Search</div>
        <div><i className="bi bi-compass-fill"></i> Explore</div>
        <div><i className="bi bi-camera-reels"></i> Reels</div>
        <div> <i className="bi bi-chat-dots"></i> Messages</div>
        <div><i className="bi bi-bell-fill"></i> Notifications</div>
        <div> <i className="bi bi-plus-lg"></i> Create</div>
        <div onClick={() => {navigate('/profile')}} ><i className="bi bi-people-fill"></i> Profile</div>
    </div>

        <div className="position-fixed bottom-0 d-flex flex-column gap-3 p-3 ">

                <div> <i className="bi bi-threads-fill"></i> Threads</div>
                <div><i className="bi bi-three-dots-vertical"></i> More</div>
        </div>


    
    </div>
   
  )
}

export default Sidebar;
