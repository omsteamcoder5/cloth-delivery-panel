import Login from '../components/Login';

export default function LoginPage({ onLogin }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Login onLogin={onLogin} />
    </div>
  );
}