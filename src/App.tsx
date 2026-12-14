import { Link,  Navigate, Route, Routes } from "react-router-dom"
import PostsLists from "./pages/PostsLists"
import PostsDetails from './pages/PostsDetails'


export default function App() {

  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/posts" replace />} />
          <Route path="/posts" element={<PostsLists /> }/> 
          <Route path="/posts/:id" element={<PostsDetails />} />
          <Route path="*" element={<p>Page Not Found.  <Link to="/posts">Back to Posts</Link></p>} />
        </Routes>  
      </main>      
    </>
  )
}


