import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { truncateToWords, type Post } from "../type"

import { FaEye } from "react-icons/fa6"
import headerImg from '../assets/laptopheader.jpg'
import { OrbitProgress } from 'react-loading-indicators'


function PostsLists() {

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  useEffect(() => {
    setLoading(true);
    setError("");
    api.list()
    .then(setPosts)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);



 return (
      <>
        <header 
          className="min-h-screen w-full bg-cover bg-center relative" 
          style= {{backgroundImage: `linear-gradient(rgba(20,23,28,0.7), rgba(17,18,23,0.7)),url(${headerImg})` }}>
          
          <div className="w-full text-white absolute top-1/2 left-0 text-center translate-x-[0%] translate-y-[-50%] max-sm:px-3">
              <h1 className="text-7xl font-bold max-sm:text-5xl">Welcome to my Personal Weblog</h1>
              <p className="mt-[20px] mb-[35px] text-xl">My Personal WebBlog about my personal views, experiences, learnings all about myself.</p>
          </div>
        </header>

        {/* PERSONAL POSTINGS */}
        <section className="w-[80%] max-sm:w-[90%] mx-auto mt-[100px] max-sm:mt-[70px]">
            <h1 className="font-semibold text-5xl max-sm:text-4xl text-white mb-[20px] text-center">My Posts</h1>

            {error && <p className="text-red-400" role='alert'>{error} Is the API running on port 3001</p>}
            
            {loading ? (
              // LOADING
              <div className="text-center">
                <OrbitProgress variant="track-disc" color="#fde002" size="medium" text="loading" size="small" textColor="" />
              </div>
            ) : posts.length === 0 ? (
              <p className='text-white text-3xl'>No Posts Yet....</p>
            ) : (
              <div className="flex flex-col">
                  {posts.map((post) => (
                      <div key={post.id} className="w-[100%] max-sm:w-[100%] max-sm:mb-5  bg-linear-to-r from-amber-200 to-yellow-300 rounded-xl mb-[5%] p-[2%]">
                        {/* <span className="bg-red-950 text-red-300 text-xs font-medium px-1.5 py-0.5 rounded align-left">NEW POST</span> */}
                        <sub className='mt-[5px] text-sm max-sm:block max-sm:text-right hidden max-sm:pr-2'>created on - {post.date}</sub>
                        {/* TITLE AND DATE */}
                        <div className="flex flex-row justify-between max-sm:flex-col">
                          <h4 className="text-3xl max-sm:text-xl max-sm:text-center font-semibold mt-2 mb-3">{post.title}</h4>
                          <sub className='mt-[5px] text-sm max-sm:hidden'>created on - {post.date}</sub>
                        </div>
                        {/* PARAGRAPHS */}
                        <p className="text-justify mb-[10px] indent-16 max-sm:px-2">{truncateToWords(post.body)}</p>
                        
                        
                        <div className="flex flex-row justify-end">
                            <Link to={`/posts/${post.id}`}>
                              <button className="bg-lime-600 hover:bg-green-950 cursor-pointer text-white font-semibold py-2 px-4 rounded-full shadow-sm transition duration-200">
                                <FaEye />
                              </button>
                          </Link>  
                        </div>                    
                      </div>
                  ))}
              </div>
            )}
        </section>
      </>


    )
}

export default PostsLists
