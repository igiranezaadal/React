import {Outlet} from 'react-router-dom'

export default function Messages() {
  return (
    <Container>
        <Conversations />
        <Routes>
        <Route path="/messages/:id" element={<Chat />} />
        </Routes>
        <Container>
            <Conversations />
            <Outlet />
        </Container>
    </Container>
    
  );
}