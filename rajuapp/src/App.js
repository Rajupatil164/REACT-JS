import './App.css';
import Home from './home';
import Register from './register';
import Login from './login';
import { useState } from 'react';

function App() {
  const [page, setPage] = useState('login');
  return (
    <div className="App">
      {page === 'login' && (
        <Login
          onSuccess={() => setPage('home')}
          goToRegister={() => setPage('register')}
        />
      )}
      {page === 'register' && (
        <Register
          onSuccess={() => setPage('login')}
          goToLogin={() => setPage('login')}
        />
      )}
      {page === 'home' && <Home />}
    </div>
  );
}

export default App;
