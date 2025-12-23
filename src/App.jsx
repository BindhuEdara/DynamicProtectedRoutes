
import './App.css'
import ProtectedRoute from './component/protectedRoute';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Todos from './pages/Todos';
import TodoDetails from './pages/TodoDetails';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>

          //unprotected routes
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path='/todos' element={<Todos />} />
             <Route path='/todos/:todoId' element={<TodoDetails />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
