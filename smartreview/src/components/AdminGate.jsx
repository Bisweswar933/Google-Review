import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Basic lock, not real security. Only the hash of the username and password is kept here.
const LOGIN_HASH = 'd6e5a885999df433d0bc8194022a164073528ac4e3b7c23f515a0c7de3f1568c';
const KEY = 'smartreview:admin';

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default function AdminGate({ children }) {
  const [ok, setOk] = useState(() => sessionStorage.getItem(KEY) === LOGIN_HASH);
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (ok) return children;

  const submit = async (e) => {
    e.preventDefault();
    if ((await sha256(`${user.trim()}:${password}`)) !== LOGIN_HASH) return setError('Wrong username or password.');
    sessionStorage.setItem(KEY, LOGIN_HASH);
    setOk(true);
  };

  return (
    <main className="center-page">
      <form className="contact-form" onSubmit={submit}>
        <h1>Admin login</h1>
        <label className="field"><span>Username</span><input value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" /></label>
        <label className="field"><span>Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn">Sign in</button>
        <button type="button" className="link" onClick={() => navigate('/')}>Back to home</button>
      </form>
    </main>
  );
}