import React, {useState,useEffect} from 'react'

 function Posts() {
    const [posts,setposts] = useState([]);

    useEffect(() =>{
        fetch("http://localhost:3000/posts")
        .then((data) => data.json())
        .then((data => setposts(data)))
        .catch(err => console.log(err))
    },[]);
  return (
    <div className="d-flex justify-content-center ">
        {posts.length > 0 ? (
            <div>
                {posts.map((post) => (
                    <div key={post.id}>

                        <div className="d-flex gap-3 p-3">

                            <img className="dp rounded-circle" src={post.profilePic} alt={post.username} />
                             <h5>{post.username}</h5>
                            </div>
                            <img className="image" src={post.image} alt="post" />
                        <div className="d-flex gap-3 "> 
                            <i className="bi bi-heart"></i>
                            <i className="bi bi-chat"></i>
                            <i className="bi bi-send"></i>
                        </div>
                        <div >
                            {post.likes} likes
                            
                        </div>
                        <div>
                            <strong>{post.username}</strong> {post.caption}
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

                )
                }
export default Posts;