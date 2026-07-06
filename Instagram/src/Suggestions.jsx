
import axios from 'axios';
import React , {useEffect,useState} from 'react'

 function Suggestions() {

    const [profile, setProfile] = useState([null]);
    const[suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/profile")
        .then((data) => data.json())
        .then((data => setProfile(data)))
        .catch(err => console.log(err))


         fetch("http://localhost:3000/suggestions")
        .then((data) => data.json())
        .then((data => setSuggestions(data)))
        .catch(err => console.log(err)) 

    },[]);

const handleFollow = async(id , username) => {
    axios.post("http://localhost:3000/followers",{"id":id ,"username": username})
    .then(alert('followed'))
        .catch(err => console.log(err)) 

}
 

  return (
    <div>
        <div className="suggestions m-2 w-75">

        {profile ?
        <div className="d-flex gap-3 p-3">

             <img className="dp rounded-circle" src={profile.profilePic} alt={profile.username} />
              <h5>{profile.username}</h5>
              <small className="ms-auto text-primary"> Switch</small>
        </div>

        : <p>Loading</p>
        }

        <div className="d-flex justify-content-between p-3"> 
           <p>Suggestions for you</p>
           <b>See All</b>  
       </div>



        {suggestions.length > 0 ? (
            <div>
                {suggestions.map((suggestions) => (
                    <div key={suggestions.id}>

                        <div className="d-flex gap-3 ">

                            <img className="dp rounded-circle" src={suggestions.profilePic} alt={suggestions.username} />
                             <h5>{suggestions.username}</h5>
                             <a className="text-primary ms-auto" onClick={()=>{handleFollow(suggestions.id,suggestions.username)}}>follow</a>
                            </div>
                           
                </div>
                ))}
                </div>
        ):(
                    <div>
                        Loading Posts
                    </div>
                )}



        </div>

    </div>
  )
}

export default Suggestions;