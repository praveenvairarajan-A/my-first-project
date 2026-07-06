import React, { useEffect, useState } from 'react'
import axios from 'axios'


export default function Profile() {
    const [profile, setProfile] = useState(null);

    const [followers,setFollowers] = useState([]);

    useEffect (() => {
        axios.get("http://localhost:3000/profile")
        .then(data => {setProfile(data.data);console.log(data)})
        .catch(err => console.log(err))

         axios.get("http://localhost:3000/followers")
        .then(data => setFollowers(data.data))
        .catch(err => console.log(err))


    },[])

    function HandleOnchange(e) {
        setProfile(prev => ({
            ...prev,
            [e.target.name] : e.target.value
        }))
    }

    const handleUpdate = async () => {
        axios.put("http://localhost:3000/profile",profile)
        .then(console.log("update"))
        .catch(err => console.log(err))
    }


  return (
    <div className='m-5'>
        {profile ? (
            <div>
                <img src={profile.profilePic} className='profile rounded-circle' />
                <h5>
                {profile.username}
                </h5>


                <input type='text'
                value={profile.username}
                name='username'
                className='form-control my-4'
                onChange={HandleOnchange}
                />

                <input type='text'
                name='profilePic'
                value={profile.profilePic}
                className='form-control'
                onChange={HandleOnchange}
                />

                <button className='btn btn-primary my-4' onClick={handleUpdate}>
                    update
                </button>




            </div>
    ):(
        <div>Loading page</div>
  )
}

{followers.length >0 ?(
    followers.map(follower => (
        <div key ={follower.id}>
            {follower.username}
            


            </div>
    ))
):(
    <div> Loading Followers</div>

)}
</div>
  )
}