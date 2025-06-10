import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, Copy, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [userData, setUserData] = useState<any>(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchTransactions();
    }
  }, [user]);

  const fetchUserData = async () => {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('id', user?.id)
      .single();
    setUserData(data);
  };

  const fetchTransactions = async () => {
    const { data } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false });
    setTransactions(data || []);
  };

  const handleDeposit = async () => {
    if (!depositAmount || !user) return;
    
    const amount = parseFloat(depositAmount);
    const newBalance = (userData?.balance || 0) + amount;
    const newInvested = (userData?.total_invested || 0) + amount;
    
    await supabase.from('users').update({ 
      balance: newBalance, 
      total_invested: newInvested 
    }).eq('id', user.id);
    
    await supabase.from('transactions').insert({
      user_id: user.id,
      amount: amount,
      type: 'deposit',
      description: 'USDT Deposit'
    });
    
    setDepositAmount('');
    setShowQR(false);
    fetchUserData();
    fetchTransactions();
    toast({ title: 'Deposit successful!', description: `Added $${amount} USDT to your balance.` });
  };

  const copyAddress = () => {
    navigator.clipboard.writeText('TCpx1TKLhWNRt1pRFP87pbSWauYhwECLKe');
    toast({ title: 'Address copied!', description: 'Wallet address copied to clipboard.' });
  };

  const getUserLevel = (invested: number) => {
    if (invested >= 10000) return { level: 'VIP', color: 'bg-purple-600' };
    if (invested >= 1000) return { level: 'Investor', color: 'bg-blue-600' };
    return { level: 'Basic', color: 'bg-gray-600' };
  };

  const monthlyReturn = (userData?.balance || 0) * 0.1;
  const userLevel = getUserLevel(userData?.total_invested || 0);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">Dashboard</h1>
          </div>
          <div className="flex gap-2">
            <Link to="/profile">
              <Button variant="outline">Profile</Button>
            </Link>
            <Button onClick={signOut} variant="ghost">Sign Out</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm text-gray-400">USDT Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">
                ${(userData?.balance || 0).toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm text-gray-400">Total Invested</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${(userData?.total_invested || 0).toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm text-gray-400">Monthly Return (10%)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">
                ${monthlyReturn.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm text-gray-400">User Level</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={userLevel.color}>{userLevel.level}</Badge>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" /> Deposit USDT
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-700">
              <DialogHeader>
                <DialogTitle className="text-white">Deposit USDT</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                />
                <Button onClick={() => setShowQR(true)} className="w-full">
                  Deposit Now
                </Button>
                {showQR && (
                  <div className="text-center space-y-4 p-4 bg-gray-800 rounded">
                    <div className="w-32 h-32 bg-white mx-auto rounded flex items-center justify-center">
                      <div className="text-black text-xs">QR Code</div>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-400">Wallet Address:</p>
                      <p className="font-mono text-xs break-all">TCpx1TKLhWNRt1pRFP87pbSWauYhwECLKe</p>
                      <Button onClick={copyAddress} size="sm" className="mt-2">
                        <Copy className="h-4 w-4 mr-2" /> Copy Address
                      </Button>
                    </div>
                    <Button onClick={handleDeposit} className="w-full">
                      Confirm Deposit
                    </Button>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Transaction History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {transactions.length > 0 ? (
                transactions.map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center p-3 bg-gray-800 rounded">
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-sm text-gray-400">{new Date(tx.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-green-400 font-bold">
                      +${tx.amount}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-8">No transactions yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}