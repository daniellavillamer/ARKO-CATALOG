import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { ArrowLeft, User, Mail, Lock, Users, Building2 } from 'lucide-react';
import axios from 'axios';

interface LoginRegisterProps {
  onLogin: (email: string, role: string, name: string) => void;
}

export default function LoginRegister({ onLogin }: LoginRegisterProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginRole, setLoginRole] = useState('general');
  const [isLoading, setIsLoading] = useState(false);

  const loginRoleOptions = [
    { value: 'general', label: 'General Public', color: '#4A90E2' },
    { value: 'curator', label: 'Curator', color: '#8B5CF6' },
    { value: 'staff', label: 'Museum Staff', color: '#1e3a5f' }
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Login Failed', { description: 'Please fill in all fields' });
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/auth/login', {
        username: email,
        password: password
      });

      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      toast.success('Login Successful!', { description: `Welcome back, ${user.firstName}` });
      onLogin(user.email, user.roleName, `${user.firstName} ${user.lastName}`);

      if (user.roleName === 'Curator') {
        navigate('/curator');
      } else if (user.roleName === 'Staff') {
        navigate('/staff');
      } else {
        navigate('/catalog');
      }
    } catch (error: any) {
      if (error.response) {
        const data = error.response.data;
        const msg = data?.message || JSON.stringify(data?.errors) || error.response.statusText;
        toast.error(`Login Failed (${error.response.status})`, { description: msg });
      } else if (error.request) {
        toast.error('Login Failed', { description: 'No response from server - check CORS or network' });
      } else {
        toast.error('Login Failed', { description: error.message });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f3] flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-[#1e3a5f] hover:text-[#4A90E2] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex flex-col justify-center space-y-6 p-8 bg-white rounded-lg shadow-sm">
            <div>
              <h1 className="text-4xl mb-4 text-[#1e3a5f]">ARKO Catalog</h1>
              <p className="text-[#4A5565] text-lg">
                Archival Repository of Knowledge and Origins — Museum Collections Management System
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4A90E2] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-medium text-[#1e3a5f]">Manage Collections</h3>
                  <p className="text-sm text-[#4A5565]">Catalog, organize, and manage museum artifacts and documents</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#7C3AED] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <div>
                  <h3 className="font-medium text-[#1e3a5f]">Condition Reports</h3>
                  <p className="text-sm text-[#4A5565]">Track and document item conditions with detailed reports</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#10B981] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <h3 className="font-medium text-[#1e3a5f]">Digital Archives</h3>
                  <p className="text-sm text-[#4A5565]">Access and browse the digital museum archive</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="p-8">
            <div className="flex gap-2 mb-8 border-b">
              <div className="pb-3 px-4 font-medium text-[#4A90E2] border-b-2 border-[#4A90E2]">
                Login
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5565]" />
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5565]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Account Type
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5565]" />
                  <select
                    value={loginRole}
                    onChange={(e) => setLoginRole(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                  >
                    {loginRoleOptions.map(role => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#4A90E2] hover:bg-[#357ABD] text-white py-2.5"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
