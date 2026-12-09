import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Messages from './Message'
import Chats from './Chat'
import NotFound from './NotFound'
// import Settings from './Settings'

export default function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/*" element={<NotFound />} />
        <Route path="/messages" element={<Messages />}/>
      </Routes>
    </>
  )
}
