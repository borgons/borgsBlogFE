import {useEffect, useState} from 'react'
import { useParams, Link } from 'react-router-dom';
import { api } from '../api'
import { type Post } from '../type'

import { FaAnglesLeft } from "react-icons/fa6";



export default function PostsDetail() {
  const { id } = useParams<{ id: string }>();
  
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("")

  useEffect(() => {
    if(!id) return;
    api.get(id).then(setPost).catch((e: Error) => setError(e.message));
  }, [id]);

  if(error) return <p className="text-base text-red-800" role="alert">{error} <Link to="/posts">Back to Posts</Link></p>

  if(!post) return <p>Loading...</p>

  return (
    <>
      <section className='w-[90%] mx-auto mt-[100px] bg-green-800'>
          <div key={id} className="w-[100%] bg-linear-to-r from-amber-200 to-yellow-300 rounded-xl mb-[5%] p-[2%]">
              <div className="flex flex-row justify-end">
                  <Link to={`/posts`}>
                    <button className="bg-cyan-600 hover:bg-blue-800 cursor-pointer text-white font-semibold py-2 px-4 rounded-full shadow-sm transition duration-200 max-sm:my-3">
                      <FaAnglesLeft />
                    </button>
                </Link>  
              </div>     
              <h4 className="text-3xl max-sm:text-2xl font-semibold mb-3 text-center">{post.title}</h4>
              {/* PARAGRAPHS */}
              <p className="text-justify mb-[10px] indent-16 max-sm:px-3">{post.body}</p>             
              
              <div className='flex flex-row justify-end'>
                <sub className='mt-[5px] text-sm justify-end'>created on - {post.date}</sub>
              </div>
            </div>
      </section> 
    </>
  )
}

 
