import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { ArrowRight, Shield, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/components/AuthProvider';
import { AuthForm } from '@/components/AuthForm';
import { useState } from 'react';

export default function Index() {
  const { user } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center space-y-8 mb-20">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Web3 Financial
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience the future of decentralized finance with our cutting-edge platform. 
            Earn 10% monthly returns on your USDT investments.
          </p>
          <div className="flex gap-4 justify-center">
            {user ? (
              <Link to="/dashboard">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8">
                  Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            ) : (
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8"
                onClick={() => setShowAuth(true)}
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            )}
            <Button size="lg" variant="outline" className="border-gray-600 text-white hover:bg-gray-800 text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>

        {/* Auth Modal */}
        {showAuth && !user && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="relative">
              <button 
                onClick={() => setShowAuth(false)}
                className="absolute -top-4 -right-4 text-white hover:text-gray-300 text-2xl z-10"
              >
                ×
              </button>
              <AuthForm onSuccess={() => setShowAuth(false)} />
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300">
            <CardHeader>
              <Shield className="h-12 w-12 text-blue-400 mb-4" />
              <CardTitle className="text-white">Secure & Transparent</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Built on blockchain technology with full transparency and security for all transactions.</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300">
            <CardHeader>
              <TrendingUp className="h-12 w-12 text-green-400 mb-4" />
              <CardTitle className="text-white">High Returns</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Earn consistent 10% monthly returns on your USDT investments with our proven strategies.</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300">
            <CardHeader>
              <Zap className="h-12 w-12 text-purple-400 mb-4" />
              <CardTitle className="text-white">Instant Access</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Start investing immediately with instant deposits and real-time portfolio tracking.</p>
            </CardContent>
          </Card>
        </div>

        {/* Video Section */}
        <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-gray-900/50 backdrop-blur-sm border border-gray-700">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto">
                <div className="w-0 h-0 border-l-8 border-l-blue-400 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
              </div>
              <p className="text-gray-400">24/7 Live Trading Video</p>
              <p className="text-sm text-gray-500">Experience real-time market movements</p>
            </div>
          </div>
          {/* Simulated video background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}